import './globals.css'
import Link from 'next/link'
import { Mail, Bell, User } from 'lucide-react'
export const metadata = { title: 'Marketplace' }
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-100 text-slate-900">
        <header className="border-b bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-3 text-2xl font-bold">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-600 text-white">F</span>Marketplace
            </Link>
            <div className="flex gap-5 text-slate-600" aria-hidden><Mail /><Bell /><User /></div>
          </div>
        </header>
        <main className="mx-auto max-w-6xl p-4">{children}</main>
      </body>
    </html>
  )
}
