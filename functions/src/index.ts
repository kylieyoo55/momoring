// Firebase Cloud Functions (v2, asia-northeast3) for Momoring Stripe Checkout,
// prorated Customer Portal upgrades (Pro -> Plus), and Webhook sync to Firestore momoring_profiles.
import * as crypto from 'crypto';
import * as admin from 'firebase-admin';
import { onRequest } from 'firebase-functions/v2/https';

admin.initializeApp();
const db = admin.firestore();

const REGION = 'asia-northeast3';

function setCors(res: { set: (k: string, v: string) => void }) {
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Headers', 'Authorization, Content-Type');
  res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
}

async function stripePost(path: string, secretKey: string, params: Record<string, string>) {
  const res = await fetch(`https://api.stripe.com/v1${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${secretKey}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams(params).toString(),
  });
  const data = (await res.json()) as Record<string, unknown> & { error?: { message?: string } };
  if (!res.ok) throw new Error(data.error?.message ?? `Stripe error ${res.status}`);
  return data;
}

function verifyStripeSignature(rawBody: Buffer, header: string | undefined, secret: string): boolean {
  if (!header) return false;
  const parts = Object.fromEntries(
    header.split(',').map((kv) => {
      const idx = kv.indexOf('=');
      return idx < 0 ? [kv, ''] : [kv.slice(0, idx).trim(), kv.slice(idx + 1).trim()];
    }),
  );
  const ts = parts.t;
  const sig = parts.v1;
  if (!ts || !sig) return false;
  const ageSec = Math.abs(Math.floor(Date.now() / 1000) - Number(ts));
  if (!Number.isFinite(ageSec) || ageSec > 300) return false;
  const expected = crypto.createHmac('sha256', secret).update(`${ts}.${rawBody.toString('utf8')}`).digest('hex');
  if (expected.length !== sig.length) return false;
  return crypto.timingSafeEqual(Buffer.from(expected, 'hex'), Buffer.from(sig, 'hex'));
}

const parseList = (v?: string) =>
  new Set(
    (v ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  );

export const momoringCheckout = onRequest({ region: REGION }, async (req, res) => {
  setCors(res);
  if (req.method === 'OPTIONS') {
    res.status(204).send('');
    return;
  }
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeKey) {
    res.status(500).json({ error: 'STRIPE_SECRET_KEY is not configured.' });
    return;
  }

  const authHeader = req.headers.authorization ?? '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
  if (!token) {
    res.status(401).json({ error: 'Missing Authorization Bearer token.' });
    return;
  }

  let decoded: admin.auth.DecodedIdToken;
  try {
    decoded = await admin.auth().verifyIdToken(token);
  } catch {
    res.status(401).json({ error: 'Invalid Firebase ID token.' });
    return;
  }

  const uid = decoded.uid;
  const email = decoded.email;
  const body = (req.body ?? {}) as {
    mode?: 'checkout' | 'portal';
    priceId?: string;
    plan?: 'pro' | 'plus';
    pricingTier?: 'tier1' | 'kr' | 'tier2';
    billingCycle?: 'monthly' | 'yearly';
    returnUrl?: string;
  };
  const returnUrl = (body.returnUrl || 'https://momoring.vercel.app').replace(/\/+$/, '');

  const profRef = db.collection('momoring_profiles').doc(uid);
  const profSnap = await profRef.get();
  const prof = profSnap.exists ? (profSnap.data() as Record<string, unknown>) : {};
  const customerId = typeof prof.stripeCustomerId === 'string' ? prof.stripeCustomerId : undefined;
  const active = prof.subscriptionStatus === 'active' || prof.subscriptionStatus === 'trialing';
  const tier = (typeof prof.pricingTier === 'string' ? prof.pricingTier : body.pricingTier) ?? 'tier1';
  const portalConfigId =
    tier === 'tier2'
      ? process.env.STRIPE_PORTAL_CONFIGURATION_ID_TIER2 || process.env.STRIPE_PORTAL_CONFIGURATION_ID
      : process.env.STRIPE_PORTAL_CONFIGURATION_ID;

  try {
    if (customerId && (body.mode === 'portal' || active)) {
      const portal = await stripePost('/billing_portal/sessions', stripeKey, {
        customer: customerId,
        return_url: `${returnUrl}?portal=done`,
        ...(portalConfigId ? { configuration: portalConfigId } : {}),
      });
      res.json({ url: portal.url, via: 'portal' });
      return;
    }

    if (!body.priceId || (body.plan !== 'pro' && body.plan !== 'plus')) {
      res.status(400).json({ error: 'Missing valid priceId or plan (pro/plus).' });
      return;
    }

    let ensuredCustomerId = customerId;
    if (!ensuredCustomerId) {
      const customer = await stripePost('/customers', stripeKey, {
        ...(email ? { email } : {}),
        'metadata[user_id]': uid,
        'metadata[app]': 'momoring',
      });
      ensuredCustomerId = customer.id as string;
      await profRef.set(
        {
          pricingTier: body.pricingTier ?? 'tier1',
          stripeCustomerId: ensuredCustomerId,
          planType: (prof.planType as string) ?? 'free',
          subscriptionStatus: (prof.subscriptionStatus as string) ?? 'inactive',
          updatedAt: new Date().toISOString(),
        },
        { merge: true },
      );
    }

    const session = await stripePost('/checkout/sessions', stripeKey, {
      mode: 'subscription',
      customer: ensuredCustomerId,
      'line_items[0][price]': body.priceId,
      'line_items[0][quantity]': '1',
      client_reference_id: uid,
      success_url: `${returnUrl}?checkout=success`,
      cancel_url: `${returnUrl}?checkout=cancel`,
      allow_promotion_codes: 'true',
      'metadata[app]': 'momoring',
      'metadata[user_id]': uid,
      'metadata[plan]': body.plan,
      'metadata[pricing_tier]': body.pricingTier ?? 'tier1',
      'metadata[billing_cycle]': body.billingCycle ?? 'monthly',
      'subscription_data[metadata][app]': 'momoring',
      'subscription_data[metadata][user_id]': uid,
      'subscription_data[metadata][plan]': body.plan,
      'subscription_data[metadata][pricing_tier]': body.pricingTier ?? 'tier1',
      'subscription_data[metadata][billing_cycle]': body.billingCycle ?? 'monthly',
    });

    res.json({ url: session.url, via: 'checkout' });
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});

export const momoringWebhook = onRequest({ region: REGION }, async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).send('Method not allowed');
    return;
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    res.status(500).send('Missing STRIPE_WEBHOOK_SECRET');
    return;
  }

  const sigHeader = req.header('Stripe-Signature');
  if (!verifyStripeSignature(req.rawBody, sigHeader, webhookSecret)) {
    res.status(400).send('Invalid signature');
    return;
  }

  const event = req.body as { type: string; data: { object: Record<string, unknown> } };
  const plusIds = parseList(process.env.STRIPE_PLUS_PRICE_IDS);
  const proIds = parseList(process.env.STRIPE_PRO_PRICE_IDS);

  try {
    if (event.type === 'checkout.session.completed') {
      const s = event.data.object as {
        client_reference_id?: string;
        customer?: string;
        metadata?: Record<string, string>;
      };
      if (s.metadata?.app !== 'momoring') {
        res.json({ received: true, ignored: true });
        return;
      }
      const uid = s.metadata?.user_id || s.client_reference_id;
      const plan = s.metadata?.plan === 'plus' ? 'plus' : 'pro';
      const billingCycle = s.metadata?.billing_cycle === 'yearly' ? 'yearly' : s.metadata?.billing_cycle === 'monthly' ? 'monthly' : undefined;
      if (uid) {
        await db
          .collection('momoring_profiles')
          .doc(uid)
          .set(
            {
              planType: plan,
              pricingTier: s.metadata?.pricing_tier || 'tier1',
              ...(billingCycle ? { billingCycle } : {}),
              stripeCustomerId: s.customer ?? null,
              subscriptionStatus: 'active',
              updatedAt: new Date().toISOString(),
            },
            { merge: true },
          );
      }
    } else if (
      event.type === 'customer.subscription.created' ||
      event.type === 'customer.subscription.updated' ||
      event.type === 'customer.subscription.deleted'
    ) {
      const sub = event.data.object as {
        customer?: string;
        status?: string;
        metadata?: Record<string, string>;
        items?: { data?: { price?: { id?: string; recurring?: { interval?: string } } }[] };
      };
      const priceId = sub.items?.data?.[0]?.price?.id;
      const isMomoring =
        sub.metadata?.app === 'momoring' || Boolean(priceId && (plusIds.has(priceId) || proIds.has(priceId)));
      if (!isMomoring) {
        res.json({ received: true, ignored: true });
        return;
      }
      const isDeleted = event.type === 'customer.subscription.deleted';
      const status = isDeleted ? 'canceled' : (sub.status ?? 'inactive');
      const active = !isDeleted && (status === 'active' || status === 'trialing');
      const interval = sub.items?.data?.[0]?.price?.recurring?.interval;
      const billingCycle =
        sub.metadata?.billing_cycle === 'yearly' || interval === 'year'
          ? 'yearly'
          : sub.metadata?.billing_cycle === 'monthly' || interval === 'month'
            ? 'monthly'
            : undefined;

      let planType: 'free' | 'pro' | 'plus' | undefined;
      if (!active && (status === 'canceled' || status === 'unpaid')) planType = 'free';
      else if (priceId && plusIds.has(priceId)) planType = 'plus';
      else if (priceId && proIds.has(priceId)) planType = 'pro';
      else if (sub.metadata?.plan === 'plus' || sub.metadata?.plan === 'pro') planType = sub.metadata.plan;

      const patch: Record<string, unknown> = {
        subscriptionStatus: status,
        updatedAt: new Date().toISOString(),
      };
      if (planType) patch.planType = planType;
      if (billingCycle) patch.billingCycle = billingCycle;

      if (sub.metadata?.user_id) {
        await db.collection('momoring_profiles').doc(sub.metadata.user_id).set(patch, { merge: true });
      } else if (sub.customer) {
        const snap = await db.collection('momoring_profiles').where('stripeCustomerId', '==', sub.customer).limit(1).get();
        if (!snap.empty) await snap.docs[0].ref.set(patch, { merge: true });
      }
    }
    res.json({ received: true });
  } catch (e) {
    res.status(500).json({ error: (e as Error).message });
  }
});
