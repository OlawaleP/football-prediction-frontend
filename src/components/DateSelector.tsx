import { DatePicker } from '@/components/ui/DatePicker'
import { validateDate } from '@/utils/validation.utils'
import { useState } from 'react'

interface DateSelectorProps {
  selectedDate: string
  onDateChange: (date: string) => void
}

export const DateSelector = ({ selectedDate, onDateChange }: DateSelectorProps) => {
  const [error, setError] = useState<string>('')

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value
    const validation = validateDate(newDate)
    
    if (validation.isValid) {
      setError('')
      onDateChange(newDate)
    } else {
      setError(validation.error || '')
    }
  }

  return (
    <div className="flex flex-col">
      <label htmlFor="date" className="text-sm font-medium text-gray-700 mb-1">
        Select Date
      </label>
      <DatePicker
        id="date"
        value={selectedDate}
        onChange={handleDateChange}
        error={!!error}
        className="w-48"
      />
      {error && (
        <p className="text-xs text-red-600 mt-1">{error}</p>
      )}
    </div>
  )
}