import { NextResponse } from 'next/server'
import { admin, stripe, sellerAccount, FEE_RATE } from '@/lib/server'

export async function POST(req) {
  const origin = new URL(req.url).origin
  const id = String((await req.formData()).get('listingId') || '')
  try {
    const { data: l } = await admin().from('listings').select('*').eq('id', id).single()
    if (!l || l.sold) throw new Error('Listing unavailable')
    const account = await sellerAccount(l.seller_email)
    if (!account) throw new Error('Seller not connected')
    const amount = Math.round(l.price * 100)
    // Direct charge: created on the seller's account, with our application fee
    const session = await stripe().checkout.sessions.create({
      mode: 'payment',
      line_items: [{ quantity: 1, price_data: { currency: 'usd', unit_amount: amount, product_data: { name: l.title } } }],
      payment_intent_data: { application_fee_amount: Math.round(amount * FEE_RATE) },
      metadata: { listingId: l.id },
      expires_at: Math.floor(Date.now() / 1000) + 31 * 60,
      success_url: `${origin}/success?account=${account}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/listing/${l.id}`,
    }, { stripeAccount: account })
    return NextResponse.redirect(session.url, 303)
  } catch (e) {
    console.error(e)
    return NextResponse.redirect(`${origin}/listing/${encodeURIComponent(id)}?error=1`, 303)
  }
}
