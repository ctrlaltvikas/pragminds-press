/**
 * Cloudflare Worker for The Pragminds Dispatch (press.pragminds.dev)
 * - POST /api/razorpay-webhook : Verifies Razorpay signature & syncs subscriber to Resend Audience
 * - GET  /api/subscriptions    : Token-protected overview of active/cancelled subscribers
 *
 * Required Cloudflare Worker Secrets (set via `npx wrangler secret put <NAME>`):
 *   RAZORPAY_WEBHOOK_SECRET
 *   RAZORPAY_KEY_ID
 *   RAZORPAY_KEY_SECRET
 *   RESEND_API_KEY
 *   RESEND_AUDIENCE_ID
 *   ADMIN_VIEW_TOKEN
 */

interface Env {
  ASSETS: { fetch: (req: Request) => Promise<Response> };
  RAZORPAY_WEBHOOK_SECRET?: string;
  RAZORPAY_KEY_ID?: string;
  RAZORPAY_KEY_SECRET?: string;
  RAZORPAY_PLAN_INDIVIDUAL_MONTHLY?: string;
  RAZORPAY_PLAN_INDIVIDUAL_ANNUAL?: string;
  RAZORPAY_PLAN_TEAM_MONTHLY?: string;
  RAZORPAY_PLAN_TEAM_ANNUAL?: string;
  RESEND_API_KEY?: string;
  RESEND_AUDIENCE_ID?: string;
  ADMIN_VIEW_TOKEN?: string;
}

async function verifyRazorpaySignature(
  payload: string,
  signature: string,
  secret: string
): Promise<boolean> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuffer = await crypto.subtle.sign('HMAC', key, enc.encode(payload));
  const expectedHex = Array.from(new Uint8Array(sigBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return expectedHex === signature;
}

async function syncResendSubscriber(
  env: Env,
  email: string,
  firstName: string,
  unsubscribed: boolean
) {
  if (!env.RESEND_API_KEY || !env.RESEND_AUDIENCE_ID) return;

  await fetch(`https://api.resend.com/audiences/${env.RESEND_AUDIENCE_ID}/contacts`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      first_name: firstName,
      unsubscribed,
    }),
  });
}

async function sendWelcomeEmail(env: Env, email: string, name: string) {
  if (!env.RESEND_API_KEY) return;

  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'The Pragminds Dispatch <dispatch@pragminds.dev>',
      to: [email],
      subject: 'Welcome to The Pragminds Dispatch (Founding Cohort)',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #0F172A;">
          <h2>Welcome aboard, ${name || 'Reader'}.</h2>
          <p>Your subscription to <strong>The Pragminds Dispatch</strong> is active.</p>
          <p>You will receive our weekly executive briefing every <strong>Monday at 7:30 AM IST</strong> directly in this inbox, plus our monthly deep-dive monograph PDF.</p>
          <p style="margin-top: 24px; font-size: 13px; color: #475569;">Questions or institutional seat additions? Reply directly to <a href="mailto:contact@pragminds.dev">contact@pragminds.dev</a>.</p>
        </div>
      `,
    }),
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // 0. Create Razorpay Subscription dynamically for Checkout
    if (url.pathname === '/api/create-subscription' && request.method === 'POST') {
      if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET) {
        return new Response(
          JSON.stringify({ error: 'Razorpay credentials not configured on server' }),
          { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
      }

      const body = (await request.json()) as {
        planKey?: string;
        name?: string;
        email?: string;
        organization?: string;
      };

      const planMap: Record<string, { planId?: string; totalCount: number }> = {
        individual_monthly: { planId: env.RAZORPAY_PLAN_INDIVIDUAL_MONTHLY, totalCount: 120 },
        individual_annual: { planId: env.RAZORPAY_PLAN_INDIVIDUAL_ANNUAL, totalCount: 10 },
        team_monthly: { planId: env.RAZORPAY_PLAN_TEAM_MONTHLY, totalCount: 120 },
        team_annual: { planId: env.RAZORPAY_PLAN_TEAM_ANNUAL, totalCount: 10 },
      };

      const selected = body.planKey ? planMap[body.planKey] : undefined;
      if (!selected?.planId) {
        return new Response(
          JSON.stringify({ error: 'Selected plan ID is not configured' }),
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }

      const auth = btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`);
      const rzpRes = await fetch('https://api.razorpay.com/v1/subscriptions', {
        method: 'POST',
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          plan_id: selected.planId,
          total_count: selected.totalCount,
          customer_notify: 1,
          notes: {
            name: body.name || '',
            email: body.email || '',
            organization: body.organization || '',
            planKey: body.planKey || '',
          },
        }),
      });

      const rzpData = (await rzpRes.json()) as { id?: string; error?: { description?: string } };
      if (!rzpRes.ok || !rzpData.id) {
        return new Response(
          JSON.stringify({ error: rzpData.error?.description || 'Failed to create subscription' }),
          { status: 502, headers: { 'Content-Type': 'application/json' } }
        );
      }

      return new Response(
        JSON.stringify({ subscriptionId: rzpData.id, keyId: env.RAZORPAY_KEY_ID }),
        { headers: { 'Content-Type': 'application/json' } }
      );
    }

    // 1. Razorpay Subscription Webhook
    if (url.pathname === '/api/razorpay-webhook' && request.method === 'POST') {
      const rawBody = await request.text();
      const signature = request.headers.get('x-razorpay-signature') || '';

      if (env.RAZORPAY_WEBHOOK_SECRET) {
        const valid = await verifyRazorpaySignature(
          rawBody,
          signature,
          env.RAZORPAY_WEBHOOK_SECRET
        );
        if (!valid) {
          return new Response(JSON.stringify({ error: 'Invalid signature' }), {
            status: 401,
            headers: { 'Content-Type': 'application/json' },
          });
        }
      }

      const event = JSON.parse(rawBody);
      const eventName: string = event.event || '';
      const subEntity = event.payload?.subscription?.entity;
      const payEntity = event.payload?.payment?.entity;

      const email: string | undefined =
        subEntity?.notes?.email || payEntity?.email || subEntity?.customer_email;
      const name: string = subEntity?.notes?.name || 'Subscriber';

      if (email) {
        if (eventName === 'subscription.activated' || eventName === 'subscription.charged') {
          await syncResendSubscriber(env, email, name, false);
          if (eventName === 'subscription.activated') {
            await sendWelcomeEmail(env, email, name);
          }
        } else if (
          eventName === 'subscription.cancelled' ||
          eventName === 'subscription.halted' ||
          eventName === 'subscription.completed'
        ) {
          await syncResendSubscriber(env, email, name, true);
        }
      }

      return new Response(JSON.stringify({ ok: true, event: eventName }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // 2. Token-Protected Subscriptions Overview (pulls live from Resend Audience + Razorpay)
    if (url.pathname === '/api/subscriptions' && request.method === 'GET') {
      const token = url.searchParams.get('token') || request.headers.get('x-admin-token');
      if (!env.ADMIN_VIEW_TOKEN || token !== env.ADMIN_VIEW_TOKEN) {
        return new Response(JSON.stringify({ error: 'Unauthorized' }), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }

      let contacts: unknown[] = [];
      if (env.RESEND_API_KEY && env.RESEND_AUDIENCE_ID) {
        const res = await fetch(
          `https://api.resend.com/audiences/${env.RESEND_AUDIENCE_ID}/contacts`,
          { headers: { Authorization: `Bearer ${env.RESEND_API_KEY}` } }
        );
        const data = (await res.json()) as { data?: unknown[] };
        contacts = data.data || [];
      }

      let razorpaySubs: unknown[] = [];
      if (env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET) {
        const auth = btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`);
        const rzpRes = await fetch('https://api.razorpay.com/v1/subscriptions?count=50', {
          headers: { Authorization: `Basic ${auth}` },
        });
        const rzpData = (await rzpRes.json()) as { items?: unknown[] };
        razorpaySubs = rzpData.items || [];
      }

      return new Response(
        JSON.stringify({ contacts, razorpaySubscriptions: razorpaySubs }, null, 2),
        { headers: { 'Content-Type': 'application/json' } }
      );
    }

    // 3. Static Assets / SPA Fallback
    return env.ASSETS.fetch(request);
  },
};
