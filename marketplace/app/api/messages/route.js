import { Resend } from 'resend'
import { db } from '@/lib/supabase'

export async function POST(req) {
  const { listingId, email, message } = await req.json().catch(() => ({}))
  if (!listingId || !/^\S+@\S+\.\S+$/.test(email || '') || !message?.trim() || message.length > 1000)
    return Response.json({ error: 'Enter a valid email and a message.' }, { status: 400 })
  const supabase = db()
  const { data: l } = await supabase.from('listings').select('title, seller_email').eq('id', listingId).single()
  if (!l) return Response.json({ error: 'Listing not found.' }, { status: 404 })
  const { error } = await supabase.from('messages').insert({ listing_id: listingId, buyer_email: email, seller_email: l.seller_email, message })
  if (error) return Response.json({ error: 'Could not save your message.' }, { status: 500 })

  let emailed = false
  if (process.env.RESEND_API_KEY) {
    const sent = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: 'Marketplace <onboarding@resend.dev>', to: l.seller_email, replyTo: email,
      subject: `New message about ${l.title}`, text: `${email} wrote:\n\n${message}`,
    })
    emailed = !sent.error
    if (sent.error) console.error(sent.error)
  }
  return Response.json({ emailed })
}
