import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface CardProps extends HTMLAttributes<HTMLDivElement> {}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'p-6 rounded-xl bg-white dark:bg-gray-800 shadow-sm',
          'border border-gray-200 dark:border-gray-700',
          className
        )}
        {...props}
      />
    )
  }
)

Card.displayName = 'Card'
