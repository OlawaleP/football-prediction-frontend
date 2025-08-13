# Football Predictions Frontend

A modern, responsive Next.js application that displays football match predictions with home team win probabilities above 50%. Built with TypeScript, TailwindCSS, and following React best practices.

## 🚀 Features

- **📅 Date Selection**: Pick any date to view predictions
- **🔍 Real-time Search**: Filter matches by team names or competitions
- **📱 Responsive Design**: Optimized for mobile, tablet, and desktop
- **🎯 Multiple Views**: Toggle between table and card layouts
- **⚡ Performance**: Debounced search, caching, and optimized re-renders
- **🔄 Error Handling**: Comprehensive error boundaries and API error handling
- **💾 Caching**: Session-based caching for repeated requests
- **♿ Accessibility**: Semantic HTML and keyboard navigation
- **🎨 Modern UI**: Clean design with Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Utilities**: clsx for conditional classes

## 📦 Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Running backend server (Node.js/NestJS)

### Setup Steps

1. **Clone or create the project:**
```bash
git clone 
```

2. **Install dependencies:**
```bash
npm install 
```

3. **Copy the provided source code structure:**
   - Replace all generated files with the provided code
   - Ensure the folder structure matches the specification

4. **Configure environment variables:**
```bash
# Create .env.local
echo "NEXT_PUBLIC_API_BASE_URL=http://localhost:3001" > .env.local
```

5. **Start the development server:**
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_BASE_URL` | Backend API URL | `http://localhost:3001` |

### API Integration

The frontend expects your backend to provide:

```typescript
// GET /predictions?date=YYYY-MM-DD
{
  "success": true,
  "data": [
    {
      "id": "string",
      "homeTeam": "string",
      "awayTeam": "string", 
      "homeWinChance": number, // > 50
      "matchTime": "ISO 8601 string",
      "competition": "string",
      "date": "YYYY-MM-DD",
      "venue": "string", // optional
      "round": "string"  // optional
    }
  ],
  "count": number,
  "date": "YYYY-MM-DD",
  "cached": boolean // optional
}
```

## 🎯 Key Features Explained

### Smart Caching
- Results cached in sessionStorage for 1 hour
- Visual indicator when showing cached data
- Manual refresh to bypass cache

### Search & Filter
- Real-time search across team names and competitions
- Debounced input to reduce API calls
- Clear search functionality

###