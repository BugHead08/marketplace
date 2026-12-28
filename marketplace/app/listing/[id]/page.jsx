import { notFound } from 'next/navigation'
import { Card } from '@/components/ui/field'
import { db } from '@/lib/supabase'
import { money } from '@/lib/utils'
import MessageSeller from './message'
export const dynamic = 'force-dynamic'

export default async function Listing({ params }) {
  const { id } = await params
  const { data: l } = await db().from('listings').select('*').eq('id', id).single()
  if (!l) notFound()
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_360px]">
      {l.image_url ? <img src={l.image_url} alt={l.title} className="w-full rounded-xl object-contain" /> : <div className="h-96 rounded-xl bg-slate-200" />}
      <Card className="min-w-0 space-y-3 self-start p-5">
        <h1 className="break-words text-2xl font-bold">{l.title}</h1>
        <p className="text-xl font-bold">{money(l.price)}</p>
        <p className="text-slate-500">{l.category} in {l.location}. Listed {new Date(l.created_at).toLocaleDateString('en-US', { dateStyle: 'medium' })}</p>
        <p className="whitespace-pre-wrap break-words">{l.description}</p>
        <p><b>Seller:</b> {l.seller_email}</p>
        <MessageSeller listingId={l.id} />
      </Card>
    </div>
  )
}
