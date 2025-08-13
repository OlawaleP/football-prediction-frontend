import { forwardRef } from 'react'
import { cn } from '@/lib/cn'

interface DatePickerProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  error?: boolean
}

export const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <input
        type="date"
        className={cn(
          'w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200 text-gray-900 placeholder-gray-400',
          error 
            ? 'border-red-300 focus:ring-red-500' 
            : 'border-gray-300',
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)

DatePicker.displayName = 'DatePicker'