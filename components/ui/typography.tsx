// components/ui/typography.tsx
import { cn } from '@/lib/utils'
import { ReactNode } from 'react'
import { Pixelify_Sans } from 'next/font/google'

const pixelifySans = Pixelify_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

type TypographyProps = {
  children: ReactNode
  className?: string
}

export function Heading({ children, className }: TypographyProps) {
  return (
    <h1 className={cn(
      'text-xl sm:text-[24px] md:text-[20px] lg:text-[24px] xl:text-[28px] font-semibold text-zinc-900',
      pixelifySans.className,
      className
    )}>
      {children}
    </h1>
  )
}

export function SubHeading2({ children, className }: TypographyProps) {
  return (
    <h2 className={cn(
      'text-md sm:text-[16px] md:text-[18px] lg:text-[20px] xl:text-[22px] font-semibold text-zinc-900',
      className
    )}>
      {children}
    </h2>
  )
}

export function SubHeading3({ children, className }: TypographyProps) {
  return (
    <h3 className={cn(
      'text-base sm:text-[14px] md:text-[14px] lg:text-[15px] xl:text-[16px] font-medium text-zinc-800',
      className
    )}>
      {children}
    </h3>
  )
}

export function BodyText({ children, className }: TypographyProps) {
  return (
    <p className={cn(
      'text-sm sm:text-[13px] md:text-[13px] lg:text-[14px] xl:text-[15px] font-normal text-zinc-700 leading-relaxed',
      className
    )}>
      {children}
    </p>
  )
}