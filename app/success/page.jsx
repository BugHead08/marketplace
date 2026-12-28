import Link from 'next/link'
import { CircleCheck } from 'lucide-react'
import { stripe, recordOrder } from '@/lib/server'
export const dynamic = 'force-dynamic'

export default async function Success({ searchParams }) {
  const { session_id, account } = await searchParams
  let order = null
  try {
    const session = await stripe().checkout.sessions.retrieve(session_id, {}, { stripeAccount: account })
    order = await recordOrder(session, account)
  } catch (e) { console.error(e) }
  const ok = order && !order.refunded
  return (
    <div className="mx-auto max-w-md space-y-4 py-24 text-center">
      {ok && <CircleCheck size={72} className="mx-auto text-green-600" />}
      <h1 className="text-3xl font-bold">{ok ? 'Payment successful!' : order ? 'Item already sold' : 'We couldn’t confirm your order'}</h1>
      <p className="text-slate-600">{ok ? `Thank you for buying ${order.listing.title}.`
        : order ? 'Your payment has been refunded.' : 'Refresh this page. Don’t pay again if your card was charged.'}</p>
      <Link href="/" className="inline-block rounded-md bg-blue-600 px-4 py-2 text-white">Back to Marketplace</Link>
    </div>
  )
}
