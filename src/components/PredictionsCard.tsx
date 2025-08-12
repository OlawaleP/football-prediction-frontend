import { Prediction } from '@/types/prediction.types'
import { Card, CardContent } from '@/components/ui/Card'
import { formatTime } from '@/utils/date.utils'
import { formatWinChance, getCompetitionColor } from '@/utils/format.utils'
import { Calendar, Clock, Trophy, MapPin } from 'lucide-react'

interface PredictionsCardsProps {
  predictions: Prediction[]
}

export const PredictionsCards = ({ predictions }: PredictionsCardsProps) => {
  if (predictions.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No predictions to display
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {predictions.map((prediction, index) => (
        <Card key={prediction.id || index} className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            {/* Competition Badge */}
            <div className="flex items-center justify-between mb-4">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCompetitionColor(
                  prediction.competition
                )}`}
              >
                <Trophy className="w-3 h-3 mr-1" />
                {prediction.competition}
              </span>
              
              <div className="flex items-center text-sm text-gray-500">
                <Clock className="w-4 h-4 mr-1" />
                {formatTime(prediction.matchTime)}
              </div>
            </div>

            {/* Teams */}
            <div className="text-center mb-4">
              <div className="flex items-center justify-center space-x-3">
                <div className="flex-1 text-right">
                  <div className="font-semibold text-lg text-primary-600 truncate">
                    {prediction.homeTeam}
                  </div>
                  <div className="text-xs text-gray-500">HOME</div>
                </div>
                
                <div className="flex-shrink-0 bg-gray-100 rounded-full px-3 py-1">
                  <span className="text-sm font-medium text-gray-600">VS</span>
                </div>
                
                <div className="flex-1 text-left">
                  <div className="font-semibold text-lg text-gray-800 truncate">
                    {prediction.awayTeam}
                  </div>
                  <div className="text-xs text-gray-500">AWAY</div>
                </div>
              </div>
            </div>

            {/* Win Probability */}
            <div className="text-center mb-4">
              <div className="inline-flex flex-col items-center">
                <div className="text-xs text-gray-500 mb-1">HOME WIN PROBABILITY</div>
                <div
                  className={`inline-flex items-center px-4 py-2 rounded-full text-lg font-bold ${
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
            </div>

            {/* Additional Info */}
            <div className="border-t border-gray-100 pt-4 space-y-2">
              {prediction.venue && (
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                  <span className="truncate">{prediction.venue}</span>
                </div>
              )}
              
              {prediction.round && (
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                  <span>{prediction.round}</span>
                </div>
              )}
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    prediction.homeWinChance >= 70
                      ? 'bg-green-500'
                      : prediction.homeWinChance >= 60
                      ? 'bg-yellow-500'
                      : 'bg-orange-500'
                  }`}
                  style={{ width: `${prediction.homeWinChance}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}