/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Match, Prediction, User } from '../types';

/**
 * Recalculates points and stats for a single user based on all matches and their predictions.
 * Applies exact score match points and daily sweep bonuses.
 */
export function calculateUserPoints(
  userId: string,
  allMatches: Match[],
  allPredictions: Prediction[]
): {
  points: number,
  correctScores: number,
  predictedCount: number,
  bonusPoints: number
} {
  const userPredictions = allPredictions.filter(p => p.userId === userId);
  const finishedMatches = allMatches.filter(m => m.status === 'Finalizado');

  let basePoints = 0;
  let correctScores = 0;
  const predictedCount = userPredictions.filter(p => p.homePredict !== null && p.awayPredict !== null).length;

  // Group finished matches by day (YYYY-MM-DD)
  const matchesByDay: { [date: string]: Match[] } = {};
  
  finishedMatches.forEach(match => {
    // Extract date portion: YYYY-MM-DD
    const dateKey = match.dateStr.substring(0, 10);
    if (!matchesByDay[dateKey]) {
      matchesByDay[dateKey] = [];
    }
    matchesByDay[dateKey].push(match);
  });

  let bonusPoints = 0;

  // Evaluate each day's performance
  Object.keys(matchesByDay).forEach(dateKey => {
    const dayMatches = matchesByDay[dateKey];
    if (dayMatches.length === 0) return;

    let allCorrectThisDay = true;
    let playedSelectionsCount = 0;

    dayMatches.forEach(match => {
      const pred = userPredictions.find(p => p.matchId === match.id);
      
      if (!pred || pred.homePredict === null || pred.awayPredict === null) {
        allCorrectThisDay = false;
        return;
      }

      playedSelectionsCount++;
      const isExact = 
        pred.homePredict === match.homeTeamScore && 
        pred.awayPredict === match.awayTeamScore;

      if (isExact) {
        basePoints += 2;
        correctScores++;
      } else {
        allCorrectThisDay = false;
      }
    });

    // Bonus: If the user predicted EVERY finished match on this day, and got ALL of them 100% correct
    if (allCorrectThisDay && playedSelectionsCount === dayMatches.length && dayMatches.length > 0) {
      bonusPoints += 3;
    }
  });

  return {
    points: basePoints + bonusPoints,
    correctScores,
    predictedCount,
    bonusPoints
  };
}

/**
 * Updates full list of users with their new scores, sorts them, and computes ranking positions.
 */
export function updateRanking(
  users: User[],
  allMatches: Match[],
  allPredictions: Prediction[]
): User[] {
  const updatedUsersByScore = users.map(user => {
    // If user is admin and we don't calculate points for them, we can still compute them or skip. We calculate for everyone.
    const stats = calculateUserPoints(user.id, allMatches, allPredictions);
    return {
      ...user,
      points: stats.points,
      correctScoresCount: stats.correctScores,
      matchesPredictedCount: stats.predictedCount,
      bonusPoints: stats.bonusPoints
    };
  });

  // Sort descending by points, then by correct scores, then alphabetically
  const sorted = [...updatedUsersByScore].sort((a, b) => {
    if (b.points !== a.points) {
      return b.points - a.points;
    }
    if (b.correctScoresCount !== a.correctScoresCount) {
      return b.correctScoresCount - a.correctScoresCount;
    }
    return a.name.localeCompare(b.name);
  });

  // Assign ranking positioning (handling ties elegantly or sequential)
  return sorted.map((user, index) => ({
    ...user,
    currentPosition: index + 1
  }));
}
