import { NextResponse } from 'next/server'
import { admin, stripe, sellerAccount } from '@/lib/server'

export async function POST(req) {
  const origin = new URL(req.url).origin
  try {
    const email = String((await req.formData()).get('email') || '').trim().toLowerCase()
    if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error('Invalid email')
    let id = await sellerAccount(email)
    if (!id) {
      const account = await stripe().accounts.create({ type: 'standard', email })
      const { error } = await admin().from('sellers').insert({ email, stripe_account_id: account.id })
      if (error) throw error
      id = account.id
    }
    const account = await stripe().accounts.retrieve(id)
    if (account.details_submitted) return NextResponse.redirect(`${origin}/connect?account=${id}`, 303)
    const link = await stripe().accountLinks.create({
      account: id, type: 'account_onboarding',
      refresh_url: `${origin}/connect?retry=1`, return_url: `${origin}/connect?account=${id}`,
    })
    return NextResponse.redirect(link.url, 303)
  } catch (e) {
    console.error(e)
    return NextResponse.redirect(`${origin}/connect?error=1`, 303)
  }
}
