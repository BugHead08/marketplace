import { notFound } from 'next/navigation'
import { Card } from '@/components/ui/field'
import { db } from '@/lib/supabase'
import { money } from '@/lib/utils'
import { canSell } from '@/lib/server'
import MessageSeller from './message'
export const dynamic = 'force-dynamic'

export default async function Listing({ params, searchParams }) {
  const { id } = await params
  const { error } = await searchParams
  const { data: l } = await db().from('listings').select('*').eq('id', id).single()
  if (!l) notFound()
  const buyable = !l.sold && l.price >= 1 && await canSell(l.seller_email)
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_360px]">
      {l.image_url ? <img src={l.image_url} alt={l.title} className="w-full rounded-xl object-contain" /> : <div className="h-96 rounded-xl bg-slate-200" />}
      <Card className="min-w-0 space-y-3 self-start p-5">
        <h1 className="break-words text-2xl font-bold">{l.title}</h1>
        <p className="text-xl font-bold">{money(l.price)}</p>
        <p className="text-slate-500">{l.category} in {l.location}. Listed {new Date(l.created_at).toLocaleDateString('en-US', { dateStyle: 'medium' })}</p>
        <p className="whitespace-pre-wrap break-words">{l.description}</p>
        <p><b>Seller:</b> {l.seller_email}</p>
        {l.sold && <p className="rounded-md bg-red-100 p-2 text-center font-bold text-red-800">Sold</p>}
        {buyable && (
          <form action="/api/checkout" method="post">
            <input type="hidden" name="listingId" value={l.id} />
            <button className="w-full rounded-md bg-green-600 px-4 py-2 font-medium text-white">Buy Now</button>
          </form>
        )}
        {error && <p className="text-red-700">Checkout couldn’t start. Please try again.</p>}
        <MessageSeller listingId={l.id} />
      </Card>
    </div>
  )
}
