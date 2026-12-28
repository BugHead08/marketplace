// Server only: never import this from a 'use client' file
import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'

export const FEE_RATE = 0.10
export const stripe = () => {
  const key = process.env.STRIPE_SECRET_KEY
  if (!key?.startsWith('sk_test_')) throw new Error('STRIPE_SECRET_KEY must be a test key (sk_test_...)')
  return new Stripe(key)
}
export const admin = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY)

export async function sellerAccount(email) {
  const { data, error } = await admin().from('sellers').select('stripe_account_id').eq('email', email.trim().toLowerCase()).maybeSingle()
  if (error) throw error
  return data?.stripe_account_id
}

export async function canSell(email) {
  try {
    const id = await sellerAccount(email)
    return id ? (await stripe().accounts.retrieve(id)).charges_enabled : false
  } catch (e) { console.error(e); return false }
}

// Used by the success page and the webhook. Safe to run twice.
export async function recordOrder(session, account) {
  if (session.payment_status !== 'paid') return null
  const db = admin()
  const { data: l } = await db.from('listings').select('*').eq('id', session.metadata?.listingId).maybeSingle()
  // The payment must be on this seller's account and for the listed price
  if (!l || (await sellerAccount(l.seller_email)) !== account || session.amount_total !== Math.round(l.price * 100)) return null
  const { error } = await db.from('orders').insert({
    listing_id: l.id, stripe_session_id: session.id, stripe_account_id: account,
    buyer_email: session.customer_details?.email, amount: session.amount_total,
    fee: Math.round(session.amount_total * FEE_RATE),
  })
  if (error) {
    if (error.code !== '23505') throw error
    const { data: first } = await db.from('orders').select('stripe_session_id').eq('listing_id', l.id).single()
    if (first.stripe_session_id !== session.id) {
      // Someone else bought it first: refund this buyer
      await stripe().refunds.create({ payment_intent: session.payment_intent, refund_application_fee: true },
        { stripeAccount: account, idempotencyKey: `refund-${session.id}` })
      return { refunded: true, listing: l }
    }
  }
  const { error: soldError } = await db.from('listings').update({ sold: true }).eq('id', l.id)
  if (soldError) throw soldError
  return { listing: l }
}
