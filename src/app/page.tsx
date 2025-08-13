'use client'

import { useState, useEffect } from 'react'
import { Header } from '@/components/Header'
import { SearchFilter } from '@/components/SearchFilter'
import { usePredictions } from '@/hooks/usePredictions'
import { useDebounce } from '@/hooks/useDebounce'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { getTodayString } from '@/utils/date.utils'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { Button } from '@/components/ui/Button'
import { RefreshCw, Table, Grid } from 'lucide-react'
import { PredictionsTable } from '@/components/PredictionsTable'
import { PredictionsCards } from '@/components/PredictionsCard'
import { DateSelector } from '@/components/DAteSelector'

export default function HomePage() {
  const [selectedDate, setSelectedDate] = useState<string>(getTodayString())
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [viewMode, setViewMode] = useLocalStorage<'table' | 'cards'>('viewMode', 'table')
  const [isHydrated, setIsHydrated] = useState(false)
  
  const debouncedSearchTerm = useDebounce(searchTerm, 300)
  const { predictions, loading, error, refetch, cached } = usePredictions(selectedDate)

  useEffect(() => {
    setIsHydrated(true)
  }, [])

  const filteredPredictions = predictions.filter(prediction =>
    prediction.homeTeam.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
    prediction.awayTeam.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
    prediction.competition.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
  )

  const handleRefresh = () => {
    refetch()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Football Predictions
          </h1>
          <p className="text-gray-600">
            Discover matches where the home team has over 50% win probability
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <DateSelector
                selectedDate={selectedDate}
                onDateChange={setSelectedDate}
              />
              <SearchFilter
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                placeholder="Search teams or competitions..."
              />
            </div>
            
            <div className="flex items-center gap-2">
              {isHydrated ? (
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('table')}
                    className={`p-2 rounded-md transition-colors ${
                      viewMode === 'table'
                        ? 'bg-white shadow-sm text-primary-600'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                    title="Table view"
                  >
                    <Table size={18} />
                  </button>
                  <button
                    onClick={() => setViewMode('cards')}
                    className={`p-2 rounded-md transition-colors ${
                      viewMode === 'cards'
                        ? 'bg-white shadow-sm text-primary-600'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                    title="Card view"
                  >
                    <Grid size={18} />
                  </button>
                </div>
              ) : (
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    className="p-2 rounded-md transition-colors bg-white shadow-sm text-primary-600"
                    title="Table view"
                    disabled
                  >
                    <Table size={18} />
                  </button>
                  <button
                    className="p-2 rounded-md transition-colors text-gray-500 hover:text-gray-700"
                    title="Card view"
                    disabled
                  >
                    <Grid size={18} />
                  </button>
                </div>
              )}
              
              <Button
                onClick={handleRefresh}
                disabled={loading}
                variant="outline"
                size="sm"
                className="flex items-center gap-2"
              >
                <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                Refresh
              </Button>
            </div>
          </div>

          {cached && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                📅 Showing cached data. Click refresh to get the latest predictions.
              </p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 min-h-[400px]">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <LoadingSpinner size="lg" />
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center h-64 p-8">
              <div className="text-red-500 mb-4">⚠️</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Unable to load predictions
              </h3>
              <p className="text-gray-600 text-center mb-4">{error}</p>
              <Button onClick={handleRefresh} variant="primary">
                Try Again
              </Button>
            </div>
          ) : filteredPredictions.length === 0 && predictions.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 p-8">
              <div className="text-6xl mb-4">⚽</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No predictions found
              </h3>
              <p className="text-gray-600 text-center">
                No matches found with home team win chance above 50% for the selected date.
              </p>
            </div>
          ) : filteredPredictions.length === 0 && searchTerm ? (
            <div className="flex flex-col items-center justify-center h-64 p-8">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No matches found
              </h3>
              <p className="text-gray-600 text-center">
                No matches match your search criteria &quot;{searchTerm}&quot;
              </p>
            </div>
          ) : (
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    Predictions for {new Date(selectedDate).toLocaleDateString()}
                  </h2>
                  <p className="text-sm text-gray-600">
                    {filteredPredictions.length} matches found
                    {searchTerm && ` matching "${searchTerm}"`}
                  </p>
                </div>
              </div>

              {isHydrated && (
                viewMode === 'table' ? (
                  <PredictionsTable predictions={filteredPredictions} />
                ) : (
                  <PredictionsCards predictions={filteredPredictions} />
                )
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}