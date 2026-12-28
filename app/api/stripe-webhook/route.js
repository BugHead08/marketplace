import { stripe, recordOrder } from '@/lib/server'

export async function POST(req) {
  let event
  try {
    event = stripe().webhooks.constructEvent(await req.text(), req.headers.get('stripe-signature'), process.env.STRIPE_WEBHOOK_SECRET)
  } catch { return new Response('Bad signature', { status: 400 }) }
  if (event.type === 'checkout.session.completed') await recordOrder(event.data.object, event.account)
  return Response.json({ received: true })
}
