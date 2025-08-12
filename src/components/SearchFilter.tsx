import { Input } from '@/components/ui/Input'
import { Search, X } from 'lucide-react'

interface SearchFilterProps {
  searchTerm: string
  onSearchChange: (term: string) => void
  placeholder?: string
}

export const SearchFilter = ({ 
  searchTerm, 
  onSearchChange, 
  placeholder = "Search..." 
}: SearchFilterProps) => {
  const handleClear = () => {
    onSearchChange('')
  }

  return (
    <div className="flex flex-col">
      <label className="text-sm font-medium text-gray-700 mb-1">
        Search Teams
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-gray-400" />
        </div>
        <Input
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 pr-10 w-64"
        />
        {searchTerm && (
          <button
            onClick={handleClear}
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
          >
            <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
          </button>
        )}
      </div>
    </div>
  )
}