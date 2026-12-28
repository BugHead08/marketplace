import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input, Card } from '@/components/ui/field'
import { stripe } from '@/lib/server'
export const dynamic = 'force-dynamic'

export default async function Connect({ searchParams }) {
  const { account, error, retry } = await searchParams
  let status = ''
  if (account) {
    try {
      status = (await stripe().accounts.retrieve(account)).charges_enabled
        ? 'Stripe is connected. Your listings now show Buy Now.'
        : 'Stripe is not ready yet. Finish onboarding, or wait a minute and refresh.'
    } catch { status = 'Couldn’t check that Stripe account.' }
  }
  return (
    <Card className="mx-auto max-w-md space-y-4 p-6">
      <h1 className="text-2xl font-bold">Get paid for your listings</h1>
      <p className="text-slate-600">Enter the contact email on your listings. Marketplace keeps a 10% fee on each sale.</p>
      <form action="/api/connect" method="post" className="space-y-3">
        <Input name="email" type="email" required placeholder="your@email.com" />
        <Button className="w-full">Connect with Stripe</Button>
      </form>
      {status && <p role="status">{status}</p>}
      {retry && <p>That Stripe link expired. Enter your email to get a new one.</p>}
      {error && <p className="text-red-700">Couldn’t start Stripe onboarding. Check the server logs.</p>}
      <Link href="/" className="text-blue-600 underline">Back to Marketplace</Link>
    </Card>
  )
}
