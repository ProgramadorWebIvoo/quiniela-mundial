export const API_URL = import.meta.env.VITE_API_URL || 'https://apiquiniela.creditivoo.com/api';

// --- Laravel Database Interfaces ---
export interface DbUser {
  id: number;
  google_id?: string;
  email: string;
  name: string;
  total_points: number;
  is_admin?: boolean;
  created_at: string;
}

export interface DbTeam {
  id: number;
  name: string;
  flag_url: string;
  group_letter: string;
}

export interface DbMatch {
  id: number;
  home_team_id: number;
  away_team_id: number;
  home_team?: DbTeam;
  away_team?: DbTeam;
  match_date: string;
  start_time: string;
  home_goals_real: number | null;
  away_goals_real: number | null;
  status: 'SCHEDULED' | 'IN_PLAY' | 'FINISHED';
  predictions?: DbPrediction[];
}

export interface DbPrediction {
  id: number;
  user_id: number;
  match_id: number;
  home_goals_pred: number;
  away_goals_pred: number;
  points_earned: number;
  created_at: string;
}

export interface DbDailyBonus {
  id: number;
  user_id: number;
  match_date: string;
  bonus_points: number;
  created_at: string;
}

// --- Fetch Helpers ---
const getHeaders = () => {
  const token = localStorage.getItem('qm_token'); // For Laravel Sanctum or JWT
  return {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

export const api = {
  // --- USERS ---
  getRanking: async (page = 1): Promise<{ data: DbUser[], total: number }> => {
    // Assuming Laravel standard pagination: /api/users/ranking?page=1
    const res = await fetch(`${API_URL}/users/ranking?page=${page}`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch ranking');
    return res.json();
  },

  getCurrentUser: async (): Promise<DbUser> => {
    const res = await fetch(`${API_URL}/user`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch current user');
    return res.json();
  },

  // --- TEAMS ---
  getTeams: async (): Promise<DbTeam[]> => {
    const res = await fetch(`${API_URL}/teams`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch teams');
    return res.json();
  },

  // --- MATCHES ---
  getMatches: async (): Promise<DbMatch[]> => {
    const res = await fetch(`${API_URL}/matches`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch matches');
    return res.json();
  },

  // --- PREDICTIONS ---
  getPredictions: async (userId?: number): Promise<DbPrediction[]> => {
    const url = userId ? `${API_URL}/predictions?user_id=${userId}` : `${API_URL}/predictions`;
    const res = await fetch(url, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch predictions');
    return res.json();
  },


  savePrediction: async (matchId: number, homePred: number, awayPred: number, userId?: number): Promise<DbPrediction> => {
    const body: Record<string, unknown> = {
      match_id: matchId,
      home_goals_pred: homePred,
      away_goals_pred: awayPred
    };

    if (userId && !Number.isNaN(userId)) {
      body.user_id = userId;
    }

    const res = await fetch(`${API_URL}/predictions`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error('Failed to save prediction');
    return res.json();
  },

  saveMatchResult: async (matchId: number, homeGoalsReal: number, awayGoalsReal: number): Promise<any> => {
    const body = {
      home_goals_real: homeGoalsReal,
      away_goals_real: awayGoalsReal,
      status: 'FINISHED'
    };

    const res = await fetch(`${API_URL}/matches/${matchId}/result`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      const errorBody = await res.text();
      throw new Error(`Failed to save match result: ${errorBody}`);
    }
    return res.json();
  },

  // --- AUTHENTICATION (Example using standard email/password or Google Auth) ---
  login: async (email: string, password?: string): Promise<{ token: string, user: DbUser }> => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) throw new Error('Failed to login');
    return res.json();
  },

  register: async (name: string, email: string, password?: string): Promise<DbUser> => {
    const res = await fetch(`${API_URL}/users`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ name, email, password })
    });
    if (!res.ok) throw new Error('Failed to register');
    return res.json();
  },

  loginWithGoogle: async (googleToken: string): Promise<{ token: string, user: DbUser }> => {
    const res = await fetch(`${API_URL}/auth/google`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ token: googleToken })
    });
    if (!res.ok) throw new Error('Failed to login with Google');
    return res.json();
  }
};
