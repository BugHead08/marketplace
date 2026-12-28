import Link from 'next/link'
import Sidebar from '@/components/sidebar'
import { Button } from '@/components/ui/button'
import { Input, Card } from '@/components/ui/field'
import { db } from '@/lib/supabase'
import { money } from '@/lib/utils'
export const dynamic = 'force-dynamic'

export default async function Home({ searchParams }) {
  const { q = '', category = '' } = await searchParams
  let query = db().from('listings').select('*').order('created_at', { ascending: false })
  if (category) query = query.eq('category', category)
  if (q) query = query.ilike('title', `%${q}%`)
  const { data, error } = await query

  return (
    <div className="grid gap-6 md:grid-cols-[280px_1fr]">
      <Sidebar active={category} />
      <section className="min-w-0">
        <h1 className="mb-4 text-2xl font-bold">{category || "Today's picks"}</h1>
        <form className="mb-6 flex gap-2">
          {category && <input type="hidden" name="category" value={category} />}
          <Input key={q} name="q" defaultValue={q} placeholder="Search listings..." />
          <Button variant="dark">Search</Button>
        </form>
        {error && <p className="text-red-700">Couldn’t load listings: {error.message}</p>}
        {!error && !data.length && <p>No listings found. <Link className="text-blue-600 underline" href="/create">Create one</Link></p>}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {data?.map((l) => (
            <Link key={l.id} href={`/listing/${l.id}`}>
              <Card className="overflow-hidden">
                {l.image_url ? <img src={l.image_url} alt={l.title} className="aspect-square w-full bg-white object-contain" />
                  : <div className="aspect-square bg-slate-200" />}
                <div className="p-4">
                  <p className="text-lg font-bold">{money(l.price)}{l.sold && <span className="ml-2 rounded bg-red-100 px-2 text-sm text-red-800">Sold</span>}</p>
                  <p className="truncate">{l.title}</p>
                  <p className="text-sm text-slate-500">{l.location}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
