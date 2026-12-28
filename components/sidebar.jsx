import Link from 'next/link'
import { Tag, User } from 'lucide-react'
import { Card } from '@/components/ui/field'
import { CATEGORIES, cn } from '@/lib/utils'

export default function Sidebar({ active }) {
  return (
    <Card className="min-w-0 self-start p-5">
      <h2 className="mb-3 text-lg font-bold">Create new listing</h2>
      <Link href="/create" className="flex gap-3 p-2"><Tag size={18} />Choose listing type</Link>
      <Link href="/" className="flex gap-3 p-2"><Tag size={18} />All listings</Link>
      <Link href="/connect" className="flex gap-3 p-2"><Tag size={18} />Connect with Stripe</Link>
      <a href="mailto:?subject=Marketplace seller help" className="flex gap-3 p-2"><User size={18} />Seller help</a>
      <h2 className="mb-2 mt-4 text-lg font-bold">Categories</h2>
      <nav className="flex gap-1 overflow-x-auto md:flex-col">
        {CATEGORIES.map((c) => (
          <Link key={c} href={`/?category=${encodeURIComponent(c)}`}
            className={cn('whitespace-nowrap rounded-md px-3 py-2 text-slate-600 hover:bg-slate-100', c === active && 'bg-blue-100 text-blue-800')}>{c}</Link>
        ))}
      </nav>
    </Card>
  )
}
