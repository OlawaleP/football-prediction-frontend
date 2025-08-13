export const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-primary-600 rounded-lg p-2">
              <span className="text-white text-xl font-bold">⚽</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Football Predictions</h1>
              <p className="text-sm text-gray-600">Accurate match predictions</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <div className="text-sm text-gray-600">
              Powered by BetwaySure predictions
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}