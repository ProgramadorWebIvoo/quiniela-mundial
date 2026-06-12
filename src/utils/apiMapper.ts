import { DbUser, DbMatch, DbPrediction, DbTeam } from '../services/api';
import { User, Match, Prediction, Team } from '../types';

export const mapTeam = (dbTeam: DbTeam): Team => ({
  id: dbTeam.id.toString(),
  name: dbTeam.name,
  code: dbTeam.name.substring(0, 3).toUpperCase(),
  flagEmoji: '🏳️',
  flagUrl: dbTeam.flag_url
});

export const mapMatch = (dbMatch: DbMatch, dbTeams: DbTeam[]): Match => {
  const statusMap = {
    'SCHEDULED': 'Disponible',
    'IN_PLAY': 'Bloqueado',
    'FINISHED': 'Finalizado'
  };

  const homeSource = dbMatch.home_team ?? dbTeams.find(t => t.id === dbMatch.home_team_id);
  const awaySource = dbMatch.away_team ?? dbTeams.find(t => t.id === dbMatch.away_team_id);

  const homeTeam = homeSource ? mapTeam(homeSource) : undefined;
  const awayTeam = awaySource ? mapTeam(awaySource) : undefined;
  const group = (homeSource?.group_letter as any) || 'A';

  const dateStr = dbMatch.start_time.includes('T')
    ? dbMatch.start_time
    : `${dbMatch.match_date} ${dbMatch.start_time}`;

  return {
    id: dbMatch.id.toString(),
    home_team_id: dbMatch.home_team_id.toString(),
    away_team_id: dbMatch.away_team_id.toString(),
    homeTeamId: dbMatch.home_team_id.toString(),
    awayTeamId: dbMatch.away_team_id.toString(),
    home_team: homeTeam,
    away_team: awayTeam,
    homeTeam,
    awayTeam,
    homeTeamScore: dbMatch.home_goals_real,
    awayTeamScore: dbMatch.away_goals_real,
    group,
    dateStr,
    status: statusMap[dbMatch.status] as any
  };
};

export const mapPrediction = (dbPred: DbPrediction): Prediction => ({
  id: dbPred.id.toString(),
  userId: dbPred.user_id.toString(),
  matchId: dbPred.match_id.toString(),
  homePredict: dbPred.home_goals_pred,
  awayPredict: dbPred.away_goals_pred,
  savedAt: dbPred.created_at,
  pointsGained: dbPred.points_earned
});

export const mapUser = (dbUser: DbUser): User => {
  // Try to split name into first and last name for the UI fallback
  const nameParts = dbUser.name.split(' ');
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';

  return {
    id: dbUser.id.toString(),
    name: firstName,
    lastName: lastName,
    email: dbUser.email,
    points: dbUser.total_points, // Caching value used
    correctScoresCount: 0, // Could be hydrated by backend later
    matchesPredictedCount: 0,
    bonusPoints: 0,
    avatarUrl: `https://api.dicebear.com/7.x/adventurer/svg?seed=${dbUser.id}`,
    isAdmin: !!dbUser.is_admin
  };
};
