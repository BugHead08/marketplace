import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'
const variants = cva('inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium disabled:opacity-50', {
  variants: { variant: { default: 'bg-blue-600 text-white hover:bg-blue-700', dark: 'bg-slate-900 text-white' } },
  defaultVariants: { variant: 'default' },
})
export const Button = ({ className, variant, ...p }) => <button className={cn(variants({ variant }), className)} {...p} />
