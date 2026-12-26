// Supabase Edge Function: Receives Stripe webhook events and updates public.momoring_profiles.
// Verifies Stripe-Signature via HMAC-SHA256 using STRIPE_WEBHOOK_SECRET.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const toHex = (buf: ArrayBuffer) =>
  Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function verifyStripeSignature(rawBody: string, header: string | null, secret: string): Promise<boolean> {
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

  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const signed = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${ts}.${rawBody}`));
  return safeEqual(toHex(signed), sig);
}

const parseList = (v?: string) =>
  new Set(
    (v ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  );

function resolvePlanFromSub(
  priceId: string | undefined,
  metaPlan: string | undefined,
  plusIds: Set<string>,
  proIds: Set<string>,
): 'pro' | 'plus' | null {
  if (priceId && plusIds.has(priceId)) return 'plus';
  if (priceId && proIds.has(priceId)) return 'pro';
  if (metaPlan === 'plus' || metaPlan === 'pro') return metaPlan;
  return null;
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });

  const webhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET');
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!webhookSecret || !supabaseUrl || !serviceKey) {
    return new Response('Missing server secrets', { status: 500 });
  }

  const rawBody = await req.text();
  const ok = await verifyStripeSignature(rawBody, req.headers.get('Stripe-Signature'), webhookSecret);
  if (!ok) return new Response('Invalid signature', { status: 400 });

  const event = JSON.parse(rawBody) as { type: string; data: { object: Record<string, unknown> } };
  const admin = createClient(supabaseUrl, serviceKey);
  const plusIds = parseList(Deno.env.get('STRIPE_PLUS_PRICE_IDS'));
  const proIds = parseList(Deno.env.get('STRIPE_PRO_PRICE_IDS'));

  try {
    if (event.type === 'checkout.session.completed') {
      const s = event.data.object as {
        client_reference_id?: string;
        customer?: string;
        metadata?: Record<string, string>;
      };
      const userId = s.metadata?.user_id || s.client_reference_id;
      const plan = s.metadata?.plan === 'plus' ? 'plus' : 'pro';
      if (userId) {
        await admin.from('momoring_profiles').upsert({
          user_id: userId,
          plan_type: plan,
          pricing_tier: s.metadata?.pricing_tier || 'tier1',
          stripe_customer_id: s.customer ?? null,
          subscription_status: 'active',
          updated_at: new Date().toISOString(),
        });
      }
    } else if (event.type === 'customer.subscription.updated') {
      const sub = event.data.object as {
        customer?: string;
        status?: string;
        metadata?: Record<string, string>;
        items?: { data?: { price?: { id?: string } }[] };
      };
      const status = sub.status ?? 'inactive';
      const priceId = sub.items?.data?.[0]?.price?.id;
      const active = status === 'active' || status === 'trialing';
      const mappedPlan = resolvePlanFromSub(priceId, sub.metadata?.plan, plusIds, proIds);

      const patch: Record<string, unknown> = {
        subscription_status: status,
        updated_at: new Date().toISOString(),
      };
      if (!active && (status === 'canceled' || status === 'unpaid')) patch.plan_type = 'free';
      else if (mappedPlan) patch.plan_type = mappedPlan;

      if (sub.metadata?.user_id) {
        await admin.from('momoring_profiles').update(patch).eq('user_id', sub.metadata.user_id);
      } else if (sub.customer) {
        await admin.from('momoring_profiles').update(patch).eq('stripe_customer_id', sub.customer);
      }
    } else if (event.type === 'customer.subscription.deleted') {
      const sub = event.data.object as { customer?: string; metadata?: Record<string, string> };
      const patch = { plan_type: 'free', subscription_status: 'canceled', updated_at: new Date().toISOString() };
      if (sub.metadata?.user_id) {
        await admin.from('momoring_profiles').update(patch).eq('user_id', sub.metadata.user_id);
      } else if (sub.customer) {
        await admin.from('momoring_profiles').update(patch).eq('stripe_customer_id', sub.customer);
      }
    }
    return new Response(JSON.stringify({ received: true }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ error: (e as Error).message }), { status: 500 });
  }
});
