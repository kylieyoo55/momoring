// Supabase Edge Function: Creates a Stripe Checkout session for new Momoring subscriptions,
// or a Stripe Billing Portal session (prorated upgrade/downgrade/cancel) for active subscribers.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

async function stripePost(path: string, secretKey: string, params: Record<string, string>) {
  const res = await fetch(`https://api.stripe.com/v1${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${secretKey}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams(params).toString(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message ?? `Stripe error ${res.status}`);
  return data;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  const stripeKey = Deno.env.get('STRIPE_SECRET_KEY');
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!stripeKey || !supabaseUrl || !anonKey || !serviceKey) {
    return json({ error: 'Server Stripe/Supabase secrets are not configured.' }, 500);
  }

  // Authenticate caller from Authorization Bearer JWT
  const authHeader = req.headers.get('Authorization') ?? '';
  const userClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: authData, error: authErr } = await userClient.auth.getUser();
  if (authErr || !authData?.user) return json({ error: 'Unauthorized' }, 401);
  const user = authData.user;

  const admin = createClient(supabaseUrl, serviceKey);
  const body = (await req.json().catch(() => ({}))) as {
    mode?: 'checkout' | 'portal';
    priceId?: string;
    plan?: 'pro' | 'plus';
    pricingTier?: 'tier1' | 'kr' | 'tier2';
    billingCycle?: 'monthly' | 'yearly';
    returnUrl?: string;
  };

  const returnUrl = (body.returnUrl || 'https://momoring.app').replace(/\/+$/, '');

  // Read existing subscription profile (if any)
  const { data: profile } = await admin
    .from('momoring_profiles')
    .select('stripe_customer_id, subscription_status, plan_type')
    .eq('user_id', user.id)
    .maybeSingle();

  const customerId: string | undefined = profile?.stripe_customer_id ?? undefined;
  const hasActiveSub = profile?.subscription_status === 'active' || profile?.subscription_status === 'trialing';

  try {
    // Existing active subscriber (e.g. Pro -> Plus upgrade) or explicit portal request:
    // Send to Stripe Customer Portal so Stripe prorates the difference with zero duplicate billing.
    if (customerId && (body.mode === 'portal' || hasActiveSub)) {
      const portal = await stripePost('/billing_portal/sessions', stripeKey, {
        customer: customerId,
        return_url: `${returnUrl}?portal=done`,
      });
      return json({ url: portal.url, via: 'portal' });
    }

    if (!body.priceId || !body.plan || (body.plan !== 'pro' && body.plan !== 'plus')) {
      return json({ error: 'Missing valid priceId or plan (pro/plus).' }, 400);
    }

    // Ensure a Stripe Customer exists for this user so webhooks & portal stay linked
    let ensuredCustomerId = customerId;
    if (!ensuredCustomerId) {
      const customer = await stripePost('/customers', stripeKey, {
        ...(user.email ? { email: user.email } : {}),
        'metadata[user_id]': user.id,
      });
      ensuredCustomerId = customer.id;
      await admin.from('momoring_profiles').upsert({
        user_id: user.id,
        pricing_tier: body.pricingTier ?? 'tier1',
        stripe_customer_id: ensuredCustomerId,
        updated_at: new Date().toISOString(),
      });
    }

    const session = await stripePost('/checkout/sessions', stripeKey, {
      mode: 'subscription',
      customer: ensuredCustomerId!,
      'line_items[0][price]': body.priceId,
      'line_items[0][quantity]': '1',
      client_reference_id: user.id,
      success_url: `${returnUrl}?checkout=success`,
      cancel_url: `${returnUrl}?checkout=cancel`,
      allow_promotion_codes: 'true',
      'metadata[user_id]': user.id,
      'metadata[plan]': body.plan,
      'metadata[pricing_tier]': body.pricingTier ?? 'tier1',
      'metadata[billing_cycle]': body.billingCycle ?? 'monthly',
      'subscription_data[metadata][user_id]': user.id,
      'subscription_data[metadata][plan]': body.plan,
      'subscription_data[metadata][pricing_tier]': body.pricingTier ?? 'tier1',
    });

    return json({ url: session.url, via: 'checkout' });
  } catch (e) {
    return json({ error: (e as Error).message }, 500);
  }
});
