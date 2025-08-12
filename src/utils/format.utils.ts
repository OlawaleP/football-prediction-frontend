export const formatWinChance = (chance: number): string => {
  return `${chance.toFixed(1)}%`;
};

export const formatTeamName = (name: string): string => {
  return name.trim().replace(/\s+/g, ' ');
};

export const getCompetitionColor = (competition: string): string => {
  const colors: Record<string, string> = {
    'Premier League': 'bg-purple-100 text-purple-800',
    'La Liga': 'bg-yellow-100 text-yellow-800',
    'Serie A': 'bg-blue-100 text-blue-800',
    'Bundesliga': 'bg-red-100 text-red-800',
    'Ligue 1': 'bg-indigo-100 text-indigo-800',
    'Champions League': 'bg-green-100 text-green-800',
    'Europa League': 'bg-orange-100 text-orange-800',
  };
  
  return colors[competition] || 'bg-gray-100 text-gray-800';
};

export const truncateText = (text: string, maxLength: number): string => {
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
};