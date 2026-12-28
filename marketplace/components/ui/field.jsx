import { cn } from '@/lib/utils'
const base = 'w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-blue-600'
export const Input = ({ className, ...p }) => <input className={cn(base, className)} {...p} />
export const Textarea = ({ className, ...p }) => <textarea className={cn(base, className)} rows={4} {...p} />
export const Select = ({ className, ...p }) => <select className={cn(base, className)} {...p} />
export const Card = ({ className, ...p }) => <div className={cn('rounded-xl border bg-white shadow-sm', className)} {...p} />
