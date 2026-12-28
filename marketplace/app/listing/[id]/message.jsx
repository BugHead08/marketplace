'use client'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input, Textarea } from '@/components/ui/field'

export default function MessageSeller({ listingId }) {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  async function send(e) {
    e.preventDefault(); setBusy(true); setStatus('')
    const form = e.currentTarget
    try {
      const res = await fetch('/api/messages', { method: 'POST', body: JSON.stringify({ listingId, ...Object.fromEntries(new FormData(form)) }) })
      const out = await res.json()
      if (!res.ok) throw new Error(out.error)
      form.reset()
      setStatus(out.emailed ? 'Message sent. The seller was emailed.' : 'Message saved, but the email could not be sent.')
    } catch (err) { setStatus(err.message) }
    setBusy(false)
  }
  if (!open) return <Button className="w-full" onClick={() => setOpen(true)}>Message Seller</Button>
  return (
    <form onSubmit={send} className="space-y-2">
      <Input name="email" type="email" required placeholder="Your email" />
      <Textarea name="message" required maxLength={1000} placeholder="Is this still available?" />
      <Button className="w-full" disabled={busy}>{busy ? 'Sending...' : 'Send message'}</Button>
      <p role="status">{status}</p>
    </form>
  )
}
