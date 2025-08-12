import { Prediction } from '@/types/prediction.types'
import { formatTime, formatDisplayDate } from '@/utils/date.utils'
import { formatWinChance, getCompetitionColor } from '@/utils/format.utils'
import { Calendar, Clock, Trophy } from 'lucide-react'

interface PredictionsTableProps {
  predictions: Prediction[]
}

export const PredictionsTable = ({ predictions }: PredictionsTableProps) => {
  if (predictions.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No predictions to display
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 font-semibold text-gray-900">Match</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-900">Competition</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-900">Time</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-900">Home Win %</th>
          </tr>
        </thead>
        <tbody>
          {predictions.map((prediction, index) => (
            <tr
              key={prediction.id || index}
              className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
            >
              <td className="py-4 px-4">
                <div className="flex flex-col">
                  <div className="font-medium text-gray-900 flex items-center">
                    <span className="text-primary-600 font-semibold">
                      {prediction.homeTeam}
                    </span>
                    <span className="mx-2 text-gray-400">vs</span>
                    <span>{prediction.awayTeam}</span>
                  </div>
                  {prediction.venue && (
                    <div className="text-sm text-gray-500 mt-1">
                      📍 {prediction.venue}
                    </div>
                  )}
                </div>
              </td>
              
              <td className="py-4 px-4">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCompetitionColor(
                    prediction.competition
                  )}`}
                >
                  <Trophy className="w-3 h-3 mr-1" />
                  {prediction.competition}
                </span>
                {prediction.round && (
                  <div className="text-xs text-gray-500 mt-1">
                    {prediction.round}
                  </div>
                )}
              </td>
              
              <td className="py-4 px-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="w-4 h-4 mr-1" />
                  {formatTime(prediction.matchTime)}
                </div>
              </td>
              
              <td className="py-4 px-4 text-right">
                <div className="flex items-center justify-end">
                  <div
                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
                      prediction.homeWinChance >= 70
                        ? 'bg-green-100 text-green-800'
                        : prediction.homeWinChance >= 60
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-orange-100 text-orange-800'
                    }`}
                  >
                    {formatWinChance(prediction.homeWinChance)}
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}