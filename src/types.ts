/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Team {
  id: string; // e.g., 'BR', 'AR', 'FR'
  name: string;
  code: string; // tri-code like BRA, ARG, FRA
  flagEmoji: string; // Emoji flag for robust render without broken image URLs
  flagUrl?: string;
}

export interface Match {
  id: string;
  home_team_id?: string;
  away_team_id?: string;
  homeTeamId?: string;
  awayTeamId?: string;
  home_team?: Team;
  away_team?: Team;
  homeTeam?: Team;
  awayTeam?: Team;
  match_date: string;
  homeTeamScore: number | null; // null if not finished
  awayTeamScore: number | null; // null if not finished
  group: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';
  start_time: string; // ISO string or simple YYYY-MM-DD HH:mm for lockout checks
  status: 'Disponible' | 'Bloqueado' | 'Finalizado';
}

export interface Prediction {
  id: string;
  userId: string;
  matchId: string;
  homePredict: number | null;
  awayPredict: number | null;
  savedAt: string;
  pointsGained: number; // calculated once final score is set
}

export interface User {
  id: string;
  name: string;
  lastName: string;
  email: string;
  points: number;
  correctScoresCount: number; // accurate matches predicted
  matchesPredictedCount: number; // predictions submitted
  bonusPoints: number; // accumulated bonus days
  currentPosition?: number;
  avatarUrl: string;
  isAdmin: boolean;
}

export interface RealtimeNotification {
  id: string;
  text: string;
  type: 'info' | 'success' | 'alert' | 'goal';
  timestamp: string;
}
