/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Team, Match, User, Prediction, RealtimeNotification } from '../types';

export const TEAMS: Team[] = [
  // Grupo A
  { id: 'QA', name: 'Qatar', code: 'QAT', flagEmoji: '🇶🇦' },
  { id: 'EC', name: 'Ecuador', code: 'ECU', flagEmoji: '🇪🇨' },
  { id: 'SN', name: 'Senegal', code: 'SEN', flagEmoji: '🇸🇳' },
  { id: 'NL', name: 'Países Bajos', code: 'NED', flagEmoji: '🇳🇱' },
  // Grupo B
  { id: 'ENG', name: 'Inglaterra', code: 'ENG', flagEmoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { id: 'IRN', name: 'Irán', code: 'IRN', flagEmoji: '🇮🇷' },
  { id: 'USA', name: 'EE. UU.', code: 'USA', flagEmoji: '🇺🇸' },
  { id: 'WAL', name: 'Gales', code: 'WAL', flagEmoji: '🏴󠁧󠁢󠁷󠁬󠁳󠁿' },
  // Grupo C
  { id: 'ARG', name: 'Argentina', code: 'ARG', flagEmoji: '🇦🇷' },
  { id: 'KSA', name: 'Arabia Saudita', code: 'KSA', flagEmoji: '🇸🇦' },
  { id: 'MEX', name: 'México', code: 'MEX', flagEmoji: '🇲🇽' },
  { id: 'POL', name: 'Polonia', code: 'POL', flagEmoji: '🇵🇱' },
  // Grupo D
  { id: 'FRA', name: 'Francia', code: 'FRA', flagEmoji: '🇫🇷' },
  { id: 'AUS', name: 'Australia', code: 'AUS', flagEmoji: '🇦🇺' },
  { id: 'DEN', name: 'Dinamarca', code: 'DEN', flagEmoji: '🇩🇰' },
  { id: 'TUN', name: 'Túnez', code: 'TUN', flagEmoji: '🇹🇳' },
  // Grupo E
  { id: 'ESP', name: 'España', code: 'ESP', flagEmoji: '🇪🇸' },
  { id: 'CRC', name: 'Costa Rica', code: 'CRC', flagEmoji: '🇨🇷' },
  { id: 'GER', name: 'Alemania', code: 'GER', flagEmoji: '🇩🇪' },
  { id: 'JPN', name: 'Japón', code: 'JPN', flagEmoji: '🇯🇵' },
  // Grupo F
  { id: 'BEL', name: 'Bélgica', code: 'BEL', flagEmoji: '🇧🇪' },
  { id: 'CAN', name: 'Canadá', code: 'CAN', flagEmoji: '🇨🇦' },
  { id: 'MAR', name: 'Marruecos', code: 'MAR', flagEmoji: '🇲🇦' },
  { id: 'CRO', name: 'Croacia', code: 'CRO', flagEmoji: '🇭🇷' },
  // Grupo G
  { id: 'BRA', name: 'Brasil', code: 'BRA', flagEmoji: '🇧🇷' },
  { id: 'SRB', name: 'Serbia', code: 'SRB', flagEmoji: '🇷🇸' },
  { id: 'SUI', name: 'Suiza', code: 'SUI', flagEmoji: '🇨🇭' },
  { id: 'CMR', name: 'Camerún', code: 'CMR', flagEmoji: '🇨🇲' },
  // Grupo H
  { id: 'POR', name: 'Portugal', code: 'POR', flagEmoji: '🇵🇹' },
  { id: 'GHA', name: 'Ghana', code: 'GHA', flagEmoji: '🇬🇭' },
  { id: 'URU', name: 'Uruguay', code: 'URU', flagEmoji: '🇺🇾' },
  { id: 'KOR', name: 'Corea del Sur', code: 'KOR', flagEmoji: '🇰🇷' }
];

export const INITIAL_MATCHES: Match[] = [
  // Grupo A
  { id: 'm1', homeTeamId: 'QA', awayTeamId: 'EC', homeTeamScore: 0, awayTeamScore: 2, group: 'A', dateStr: '2026-06-10T11:00:00', status: 'Finalizado' },
  { id: 'm2', homeTeamId: 'SN', awayTeamId: 'NL', homeTeamScore: 0, awayTeamScore: 2, group: 'A', dateStr: '2026-06-10T14:00:00', status: 'Finalizado' },
  { id: 'm3', homeTeamId: 'QA', awayTeamId: 'SN', homeTeamScore: null, awayTeamScore: null, group: 'A', dateStr: '2026-06-20T10:00:00', status: 'Disponible' },
  
  // Grupo B
  { id: 'm4', homeTeamId: 'ENG', awayTeamId: 'IRN', homeTeamScore: 6, awayTeamScore: 2, group: 'B', dateStr: '2026-06-11T12:00:00', status: 'Finalizado' },
  { id: 'm5', homeTeamId: 'USA', awayTeamId: 'WAL', homeTeamScore: 1, awayTeamScore: 1, group: 'B', dateStr: '2026-06-11T15:00:00', status: 'Finalizado' },
  { id: 'm6', homeTeamId: 'WAL', awayTeamId: 'IRN', homeTeamScore: null, awayTeamScore: null, group: 'B', dateStr: '2026-06-21T07:00:00', status: 'Disponible' },

  // Grupo C
  { id: 'm7', homeTeamId: 'ARG', awayTeamId: 'KSA', homeTeamScore: 1, awayTeamScore: 2, group: 'C', dateStr: '2026-06-12T05:00:00', status: 'Finalizado' },
  { id: 'm8', homeTeamId: 'MEX', awayTeamId: 'POL', homeTeamScore: 0, awayTeamScore: 0, group: 'C', dateStr: '2026-06-12T11:00:00', status: 'Finalizado' },
  { id: 'm9', homeTeamId: 'ARG', awayTeamId: 'MEX', homeTeamScore: null, awayTeamScore: null, group: 'C', dateStr: '2026-06-22T14:00:00', status: 'Disponible' },

  // Grupo D
  { id: 'm10', homeTeamId: 'DEN', awayTeamId: 'TUN', homeTeamScore: 0, awayTeamScore: 0, group: 'D', dateStr: '2026-06-13T08:00:00', status: 'Finalizado' },
  { id: 'm11', homeTeamId: 'FRA', awayTeamId: 'AUS', homeTeamScore: 4, awayTeamScore: 1, group: 'D', dateStr: '2026-06-13T14:00:00', status: 'Finalizado' },
  { id: 'm12', homeTeamId: 'FRA', awayTeamId: 'DEN', homeTeamScore: null, awayTeamScore: null, group: 'D', dateStr: '2026-06-23T11:00:00', status: 'Disponible' },

  // Grupo E
  { id: 'm13', homeTeamId: 'GER', awayTeamId: 'JPN', homeTeamScore: null, awayTeamScore: null, group: 'E', dateStr: '2026-06-11T08:00:00', status: 'Bloqueado' }, // Bloqueado, ya pasó la hora pero no se ha cargado resultado
  { id: 'm14', homeTeamId: 'ESP', awayTeamId: 'CRC', homeTeamScore: 7, awayTeamScore: 0, group: 'E', dateStr: '2026-06-14T11:00:00', status: 'Finalizado' },
  { id: 'm15', homeTeamId: 'JPN', awayTeamId: 'CRC', homeTeamScore: null, awayTeamScore: null, group: 'E', dateStr: '2026-06-24T05:00:00', status: 'Disponible' },

  // Grupo F
  { id: 'm16', homeTeamId: 'MAR', awayTeamId: 'CRO', homeTeamScore: 0, awayTeamScore: 0, group: 'F', dateStr: '2026-06-15T05:00:00', status: 'Finalizado' },
  { id: 'm17', homeTeamId: 'BEL', awayTeamId: 'CAN', homeTeamScore: 1, awayTeamScore: 0, group: 'F', dateStr: '2026-06-15T14:00:00', status: 'Finalizado' },
  { id: 'm18', homeTeamId: 'BEL', awayTeamId: 'MAR', homeTeamScore: null, awayTeamScore: null, group: 'F', dateStr: '2026-06-25T08:00:00', status: 'Disponible' },

  // Grupo G
  { id: 'm19', homeTeamId: 'SUI', awayTeamId: 'CMR', homeTeamScore: 1, awayTeamScore: 0, group: 'G', dateStr: '2026-06-16T05:00:00', status: 'Finalizado' },
  { id: 'm20', homeTeamId: 'BRA', awayTeamId: 'SRB', homeTeamScore: 2, awayTeamScore: 0, group: 'G', dateStr: '2026-06-16T14:00:00', status: 'Finalizado' },
  { id: 'm21', homeTeamId: 'BRA', awayTeamId: 'SUI', homeTeamScore: null, awayTeamScore: null, group: 'G', dateStr: '2026-06-26T11:00:00', status: 'Disponible' },

  // Grupo H
  { id: 'm22', homeTeamId: 'URU', awayTeamId: 'KOR', homeTeamScore: null, awayTeamScore: null, group: 'H', dateStr: '2026-06-11T10:00:00', status: 'Bloqueado' }, // Bloqueado, inició hace poco, no editables
  { id: 'm23', homeTeamId: 'POR', awayTeamId: 'GHA', homeTeamScore: 3, awayTeamScore: 2, group: 'H', dateStr: '2026-06-17T11:00:00', status: 'Finalizado' },
  { id: 'm24', homeTeamId: 'POR', awayTeamId: 'URU', homeTeamScore: null, awayTeamScore: null, group: 'H', dateStr: '2026-06-27T14:00:00', status: 'Disponible' }
];

// Seed exact predictions for high scorers, random predictions for lower ranking users
export const INITIAL_NOTIFICATIONS: RealtimeNotification[] = [
  { id: 'n1', text: '¡Bienvenido a la Quiniela Mundial! Empieza a registrar tus predicciones para sumar puntos.', type: 'info', timestamp: '2026-06-11T12:00:00-07:00' },
  { id: 'n2', text: 'Se ha cargado el marcador final: Brasil 2 - 0 Serbia. ¡Felicitaciones a quienes acertaron!', type: 'goal', timestamp: '2026-06-11T12:10:00-07:00' },
  { id: 'n3', text: 'Se ha cargado el marcador final: Portugal 3 - 2 Ghana en la jornada deportiva.', type: 'success', timestamp: '2026-06-11T12:15:00-07:00' }
];

export const MOCK_USERS_RAW = [
  { id: 'u1', name: 'Enzo', lastName: 'Fernández', email: 'enzo@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Enzo' },
  { id: 'u2', name: 'Emiliano', lastName: 'Martínez', email: 'dibu@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Dibu' },
  { id: 'u3', name: 'Laura', lastName: 'Rodríguez', email: 'laura@quiniela.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Laura' },
  { id: 'u4', name: 'Carlos', lastName: 'Tevez', email: 'carlitos@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Carlos' },
  { id: 'u5', name: 'Andrés', lastName: 'Iniesta', email: 'andres@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Andres' },
  { id: 'u6', name: 'Kylian', lastName: 'Mbappé', email: 'donatello@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Kylian' },
  { id: 'u7', name: 'Zinedine', lastName: 'Zidane', email: 'zizou@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Zizou' },
  { id: 'u8', name: 'Luis', lastName: 'Suárez', email: 'lucho@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Luis' },
  { id: 'u9', name: 'Neymar', lastName: 'da Silva', email: 'ney@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Neymar' },
  { id: 'u10', name: 'Luka', lastName: 'Modrić', email: 'luka@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Luka' },
  { id: 'u11', name: 'Cristiano', lastName: 'Ronaldo', email: 'cr7@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Cristiano' },
  { id: 'u12', name: 'Lionel', lastName: 'Messi', email: 'leo@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Lionel' },
  { id: 'u13', name: 'Sofía', lastName: 'Pérez', email: 'sofia@quiniela.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Sofia' },
  { id: 'u14', name: 'Diego', lastName: 'Maradona', email: 'diego@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Diego' },
  { id: 'u15', name: 'Pelé', lastName: 'Arantes', email: 'rei@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Pele' },
  { id: 'u16', name: 'Ronaldinho', lastName: 'Gaúcho', email: 'r10@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=R10' },
  { id: 'u17', name: 'Thomas', lastName: 'Müller', email: 'thomas@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Thomas' },
  { id: 'u18', name: 'Eden', lastName: 'Hazard', email: 'hazard@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Eden' },
  { id: 'u19', name: 'Antoine', lastName: 'Griezmann', email: 'grizou@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Antoine' },
  { id: 'u20', name: 'Robert', lastName: 'Lewandowski', email: 'lewy@futbol.com', isAdmin: false, avatarUrl: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Robert' },
  // Let's add 45 more simple users to get over 60 users total for pagination testing
  ...Array.from({ length: 45 }).map((_, idx) => {
    const num = idx + 21;
    const firstNames = ['Camila', 'Mateo', 'Juan', 'Valentina', 'Santiago', 'Lucía', 'Sebastián', 'Mariana', 'Alejandro', 'Daniela', 'Nicolás', 'Paula', 'Felipe', 'Catalina', 'Fabián', 'Esteban', 'Diego', 'Gabriel', 'Ximena', 'Victoria', 'Martín', 'Agustín', 'Lucas', 'Tomás', 'Joaquín', 'Ignacio', 'Manuel', 'Álvaro', 'Javier', 'Gonzalo', 'Rafael', 'Bruno', 'Emilio', 'Simón', 'Renata', 'Julieta', 'Clara', 'Emma', 'Olivia', 'Guillermo', 'Héctor', 'Hugo', 'Iván', 'Pablo', 'Óscar'];
    const lastNames = ['González', 'Muñoz', 'Rojas', 'Díaz', 'Silva', 'Toledo', 'Soto', 'Contreras', 'Martínez', 'López', 'Rivera', 'Gómez', 'Torres', 'Ramírez', 'Flores', 'Acosta', 'Romero', 'Herrera', 'Medina', 'Castillo', 'Castro', 'Sánchez', 'Álvarez', 'Ruiz', 'Fernández', 'García', 'Pérez', 'Rodríguez', 'Hernández', 'Morales', 'Mendoza', 'Ramos', 'Gutiérrez', 'Ortega', 'Vargas', 'Reyes', 'Jiménez', 'Salazar', 'Cruz', 'Ortiz', 'Guzmán', 'Maldonado', 'Ibarra', 'Lara', 'Solís'];
    
    const pickedFirst = firstNames[idx % firstNames.length];
    const pickedLast = lastNames[(idx * 7) % lastNames.length];
    return {
      id: `u${num}`,
      name: pickedFirst,
      lastName: pickedLast,
      email: `${pickedFirst.toLowerCase()}.${pickedLast.toLowerCase()}@example.com`,
      isAdmin: false,
      avatarUrl: `https://api.dicebear.com/7.x/adventurer/svg?seed=${pickedFirst}${pickedLast}`
    };
  })
];

/**
 * Procedural simulator to generate realistic-looking predictions for all mock users,
 * then run calculations so that the general ranking board is beautifully populated in descending order.
 */
export function generateSeedData(): { users: User[], matches: Match[], predictions: Prediction[] } {
  const matches = [...INITIAL_MATCHES];
  const predictions: Prediction[] = [];
  
  // We want to generate predictions for all finished matches for every mock user
  const finishedMatches = matches.filter(m => m.status === 'Finalizado');
  
  MOCK_USERS_RAW.forEach((u, uIdx) => {
    finishedMatches.forEach(m => {
      // Different users will have different rates of prediction success
      // Let's create an accurate predictor score for higher-ranked users, or somewhat random
      let homePredict = m.homeTeamScore!;
      let awayPredict = m.awayTeamScore!;
      
      // Let's make Messi, Cr7, Mbappe, Modric, Zizou extremely good at predicting!
      const isTopPredictor = ['u12', 'u11', 'u6', 'u10', 'u7', 'u1', 'u3'].includes(u.id);
      
      if (!isTopPredictor) {
        // Vary the prediction slightly so they get lower points
        // 50% chance of predicting something else
        const rand = (uIdx + m.id.charCodeAt(0)) % 10;
        if (rand < 4) {
          homePredict = Math.max(0, m.homeTeamScore! + ((rand % 2 === 0) ? 1 : -1));
        } else if (rand < 7) {
          awayPredict = Math.max(0, m.awayTeamScore! + ((rand % 2 === 0) ? 1 : -1));
        } else if (rand === 8) {
          homePredict = 1;
          awayPredict = 0;
        }
      }
      
      predictions.push({
        id: `p_${u.id}_${m.id}`,
        userId: u.id,
        matchId: m.id,
        homePredict,
        awayPredict,
        savedAt: new Date(new Date(m.dateStr).getTime() - 3600000).toISOString(),
        pointsGained: 0 // Will be computed
      });
    });
  });

  // Calculate stats for all MOCK_USERS
  const initializedUsers: User[] = MOCK_USERS_RAW.map(rawUser => {
    // Basic fields
    return {
      id: rawUser.id,
      name: rawUser.name,
      lastName: rawUser.lastName,
      email: rawUser.email,
      isAdmin: rawUser.isAdmin,
      avatarUrl: rawUser.avatarUrl,
      points: 0,
      correctScoresCount: 0,
      matchesPredictedCount: 0,
      bonusPoints: 0
    };
  });

  // Apply calculations
  const calculatedUsers = initializedUsers.map(user => {
    const userPredictions = predictions.filter(p => p.userId === user.id);
    const finishedMatches = matches.filter(m => m.status === 'Finalizado');

    let basePoints = 0;
    let correctScores = 0;
    const predictedCount = userPredictions.filter(p => p.homePredict !== null && p.awayPredict !== null).length;

    // Group finished matches by day (YYYY-MM-DD)
    const matchesByDay: { [date: string]: Match[] } = {};
    finishedMatches.forEach(match => {
      const dateKey = match.dateStr.substring(0, 10);
      if (!matchesByDay[dateKey]) {
        matchesByDay[dateKey] = [];
      }
      matchesByDay[dateKey].push(match);
    });

    let bonusPoints = 0;

    Object.keys(matchesByDay).forEach(dateKey => {
      const dayMatches = matchesByDay[dateKey];
      let allCorrectThisDay = true;
      let playedSelectionsCount = 0;

      dayMatches.forEach(match => {
        const pred = userPredictions.find(p => p.matchId === match.id);
        if (!pred || pred.homePredict === null || pred.awayPredict === null) {
          allCorrectThisDay = false;
          return;
        }
        playedSelectionsCount++;
        const isExact = (pred.homePredict === match.homeTeamScore && pred.awayPredict === match.awayTeamScore);
        if (isExact) {
          basePoints += 2;
          correctScores++;
        } else {
          allCorrectThisDay = false;
        }
      });

      // Bonus (+3 pts) if the user predicted everything successfully on this day
      if (allCorrectThisDay && playedSelectionsCount === dayMatches.length && dayMatches.length > 0) {
        bonusPoints += 3;
      }
    });

    // Update predictions with computed points gained so the UI can show +2 or +0
    predictions.forEach(p => {
      if (p.userId === user.id) {
        const match = matches.find(m => m.id === p.matchId);
        if (match && match.status === 'Finalizado' && p.homePredict !== null && p.awayPredict !== null) {
          const isExact = (p.homePredict === match.homeTeamScore && p.awayPredict === match.awayTeamScore);
          p.pointsGained = isExact ? 2 : 0;
        }
      }
    });

    return {
      ...user,
      points: basePoints + bonusPoints,
      correctScoresCount: correctScores,
      matchesPredictedCount: predictedCount,
      bonusPoints
    };
  });

  // Sort and rank
  const sorted = [...calculatedUsers].sort((a, b) => {
    if (b.points !== a.points) {
      return b.points - a.points;
    }
    return b.correctScoresCount - a.correctScoresCount;
  });

  const rankedUsers = sorted.map((user, idx) => ({
    ...user,
    currentPosition: idx + 1
  }));

  return {
    users: rankedUsers,
    matches,
    predictions
  };
}
