import Link from 'next/link'
import { Package, Layers, Car, House } from 'lucide-react'
import Sidebar from '@/components/sidebar'
import { Card } from '@/components/ui/field'
const TYPES = [
  ['Item for sale', 'Sell a single item', Package, ''],
  ['Create multiple listings', 'Add items one after another', Layers, ''],
  ['Vehicle for sale', 'Cars, bikes and more', Car, 'Vehicles'],
  ['Home for sale or rent', 'List a property', House, 'Home Sales'],
]
export default function Create() {
  return (
    <div className="grid gap-6 md:grid-cols-[280px_1fr]">
      <Sidebar />
      <section className="min-w-0 text-center">
        <h1 className="mb-6 text-2xl font-bold">Choose listing type</h1>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {TYPES.map(([title, text, Icon, category]) => (
            <Link key={title} href={`/create/item?category=${encodeURIComponent(category)}`}>
              <Card className="h-full p-5">
                <span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-slate-200"><Icon /></span>
                <h2 className="mb-3 font-bold">{title}</h2><p className="text-sm text-slate-500">{text}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
