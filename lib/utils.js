import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
export const cn = (...a) => twMerge(clsx(a))
export const money = (n) => Number(n) === 0 ? 'Free' : '$' + Number(n).toLocaleString('en-US')
export const CATEGORIES = ['Vehicles','Property Rentals','Apparel','Classifieds','Electronics','Entertainment','Family','Free Stuff','Garden & Outdoor','Hobbies','Home Goods','Home Improvement','Home Sales','Musical Instruments','Office Supplies','Pet Supplies','Sporting Goods','Toys & Games','Buy and sell groups']
