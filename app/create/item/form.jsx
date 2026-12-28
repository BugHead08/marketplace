'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input, Textarea, Select, Card } from '@/components/ui/field'
import { db } from '@/lib/supabase'
import { CATEGORIES, money } from '@/lib/utils'

export default function Form({ initialCategory }) {
  const router = useRouter()
  const [f, setF] = useState({ title: '', category: initialCategory, price: '', location: 'Palo Alto, CA', seller_email: '', description: '' })
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const bind = (name) => ({ name, id: name, value: f[name], onChange: (e) => setF({ ...f, [name]: e.target.value }) })

  function pick(e) {
    const p = e.target.files[0]
    if (p && p.size > 5 * 1024 * 1024) { e.target.value = ''; return setError('Photo must be 5 MB or smaller.') }
    setError(''); setFile(p || null); setPreview(p ? URL.createObjectURL(p) : '')
  }

  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('')
    try {
      const supabase = db()
      let image_url = null
      if (file) {
        const path = `${crypto.randomUUID()}.${file.name.split('.').pop()}`
        const bucket = supabase.storage.from('listing-photos')
        const { error } = await bucket.upload(path, file)
        if (error) throw error
        image_url = bucket.getPublicUrl(path).data.publicUrl
      }
      const { data, error } = await supabase.from('listings').insert({ ...f, price: Number(f.price), image_url }).select().single()
      if (error) throw error
      router.push(`/listing/${data.id}`)
    } catch (err) { setError(err.message); setBusy(false) }
  }

  return (
    <div className="grid gap-6 md:grid-cols-[320px_1fr]">
      <form onSubmit={submit} className="space-y-3 text-sm font-medium">
        <label className="block">Photo<Input type="file" accept="image/jpeg,image/png,image/webp" onChange={pick} /></label>
        <label className="block">Title *<Input {...bind('title')} required maxLength={100} placeholder="What are you selling?" /></label>
        <label className="block">Category *<Select {...bind('category')} required>
          <option value="">Select a category</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </Select></label>
        <label className="block">Price *<Input {...bind('price')} type="number" min="0" step="0.01" required placeholder="0.00" /></label>
        <label className="block">Location<Input {...bind('location')} /></label>
        <label className="block">Contact email *<Input {...bind('seller_email')} type="email" required placeholder="your@email.com" /></label>
        <label className="block">Description<Textarea {...bind('description')} placeholder="Describe your item..." /></label>
        {error && <p className="text-red-700">{error}</p>}
        <Button className="w-full" disabled={busy}>{busy ? 'Creating...' : 'Create Listing'}</Button>
      </form>
      <section className="min-w-0">
        <h1 className="mb-4 text-center text-xl font-bold">Preview</h1>
        <Card className="overflow-hidden">
          {preview ? <img src={preview} alt="Preview" className="h-80 w-full object-contain" /> : <div className="h-80 bg-slate-200" />}
          <div className="space-y-2 p-5">
            <h2 className="break-words text-2xl font-bold">{f.title || 'Title'}</h2>
            <p className="text-lg font-bold">{f.price ? money(f.price) : 'Price'}</p>
            <p className="text-slate-500">Listed just now in {f.location}</p>
            {f.category && <p>Category: {f.category}</p>}
            <p className="whitespace-pre-wrap break-words">{f.description}</p>
            <h3 className="font-bold">Seller information</h3><p>{f.seller_email || 'seller@email.com'}</p>
          </div>
        </Card>
      </section>
    </div>
  )
}