/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { api } from './services/api';
import { User, Match, Prediction, RealtimeNotification } from './types';
import { generateSeedData, INITIAL_NOTIFICATIONS, TEAMS } from './data/mockData';
import { updateRanking } from './utils/pointsCalculator';
import { mapMatch, mapPrediction, mapUser } from './utils/apiMapper';

import LandingPage from './components/LandingPage';
import LoginRegister from './components/LoginRegister';
import Navbar from './components/Navbar';
import GroupMatches from './components/GroupMatches';
import AdminPanel from './components/AdminPanel';

import { Sparkles } from 'lucide-react';

export default function App() {
  // Navigation states
  const [route, setRoute] = useState<'landing' | 'login' | 'register' | 'dashboard' | 'admin'>('landing');

  // App Database states
  const [users, setUsers] = useState<User[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [notifications, setNotifications] = useState<RealtimeNotification[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [apiConnected, setApiConnected] = useState(false);

  // Success Popups
  const [globalToast, setGlobalToast] = useState<{ text: string; type: 'success' | 'alert' | 'info' } | null>(null);

  // 1. Initial State Hydration / Seeding with API and localStorage fallback
  useEffect(() => {
    const initializeData = async () => {
      let apiSuccess = false;

      const storedSession = localStorage.getItem('qm_current_user');
      let parsedSession: any = null;
      if (storedSession) {
        parsedSession = JSON.parse(storedSession);
        setCurrentUser(parsedSession);
       
        setRoute(parsedSession.isAdmin ? 'admin' : 'dashboard');
      }

      try {
        // Attempt to load from Laravel Backend API
        const predictionsPromise = parsedSession?.id && !Number.isNaN(Number(parsedSession.id))
          ? api.getPredictions(Number(parsedSession.id))
          : api.getPredictions();

        const [apiUsersResponse, apiMatches, apiPredictions, apiTeams] = await Promise.all([
          api.getRanking(1),
          api.getMatches(),
          predictionsPromise,
          api.getTeams()
        ]);

        const mappedUsers = apiUsersResponse.data.map(mapUser);
        const mappedMatches = apiMatches.map(m => mapMatch(m, apiTeams));
        const mappedPredictions = apiPredictions.map(mapPrediction);

        setUsers(mappedUsers);
        setMatches(mappedMatches);
        setPredictions(mappedPredictions);
        setApiConnected(true);
        apiSuccess = true;

        const storedNotifications = localStorage.getItem('qm_notifications');
        setNotifications(storedNotifications ? JSON.parse(storedNotifications) : INITIAL_NOTIFICATIONS);

        saveToStorage(mappedUsers, mappedMatches, mappedPredictions, notifications);
      } catch (e) {
        console.warn('Laravel backend not reachable, falling back to local mocks:', e);
      }

      if (!apiSuccess) {
        // Fallback: Local storage & Seed data
        try {
          const storedUsers = localStorage.getItem('qm_users');
          const storedMatches = localStorage.getItem('qm_matches');
          const storedPredictions = localStorage.getItem('qm_predictions');
          const storedNotifications = localStorage.getItem('qm_notifications');
          const storedSession = localStorage.getItem('qm_current_user');

          if (storedUsers && storedMatches && storedPredictions) {
            setUsers(JSON.parse(storedUsers));
            setMatches(JSON.parse(storedMatches));
            setPredictions(JSON.parse(storedPredictions));
            setNotifications(JSON.parse(storedNotifications || '[]'));
            
            if (storedSession) {
              const parsedSession = JSON.parse(storedSession);
              setCurrentUser(parsedSession);
              setRoute(parsedSession.isAdmin ? 'admin' : 'dashboard');
            }
          } else {
            const seeded = generateSeedData();
            setUsers(seeded.users);
            setMatches(seeded.matches);
            setPredictions(seeded.predictions);
            setNotifications(INITIAL_NOTIFICATIONS);

            localStorage.setItem('qm_users', JSON.stringify(seeded.users));
            localStorage.setItem('qm_matches', JSON.stringify(seeded.matches));
            localStorage.setItem('qm_predictions', JSON.stringify(seeded.predictions));
            localStorage.setItem('qm_notifications', JSON.stringify(INITIAL_NOTIFICATIONS));
          }
        } catch (e) {
          console.error('Error loading database from local storage:', e);
        }
      }
    };

    initializeData();
  }, []);

  // Sync state helpers to update localStorage
  const saveToStorage = (
    newUsers: User[],
    newMatches: Match[],
    newPredictions: Prediction[],
    newNotifications: RealtimeNotification[]
  ) => {
    localStorage.setItem('qm_users', JSON.stringify(newUsers));
    localStorage.setItem('qm_matches', JSON.stringify(newMatches));
    localStorage.setItem('qm_predictions', JSON.stringify(newPredictions));
    localStorage.setItem('qm_notifications', JSON.stringify(newNotifications));
  };

  const fetchUserPredictions = async (userId: number) => {
    try {
      const apiPredictions = await api.getPredictions(userId);
      const mappedPredictions = apiPredictions.map(mapPrediction);
      setPredictions(mappedPredictions);
      saveToStorage(users, matches, mappedPredictions, notifications);
      return mappedPredictions;
    } catch (error) {
      console.warn('No se pudieron cargar las predicciones del usuario autenticado', error);
      return predictions;
    }
  };

  // Helper trigger to display an elegant dynamic toast
  const showToast = (text: string, type: 'success' | 'alert' | 'info' = 'success') => {
    setGlobalToast({ text, type });
    setTimeout(() => {
      setGlobalToast(null);
    }, 4000);
  };

  // 2. Authentication handlers
  const handleAuthSuccess = (userData: { id?: string; name: string; lastName: string; email: string; is_admin?: boolean,ranking_position?: number }) => {
    // Check if user already exists in database
    let existingUser = users.find(u =>
      userData.id
        ? u.id === userData.id.toString()
        : u.email.toLowerCase() === userData.email.toLowerCase()
    );

    let updatedUsers = [...users];

    if (!existingUser) {
      // Auto assign Admin privileges if email contains admin or if there's first registering user to allow full testability
      const isFirstUserOrAdmin = userData.email.includes('admin') || users.length <= 1 || userData.name.toLowerCase() === 'gael';
      const isAdmin = userData.is_admin ?? isFirstUserOrAdmin;
      
      existingUser = {
        id: userData.id ? userData.id.toString() : `u_${Date.now()}`,
        name: userData.name,
        lastName: userData.lastName,
        email: userData.email,
        points: 0,
        correctScoresCount: 0,
        matchesPredictedCount: 0,
        bonusPoints: 0,
        currentPosition: userData.ranking_position,
        avatarUrl: `https://api.dicebear.com/7.x/adventurer/svg?seed=${userData.name}${userData.lastName}`,
        isAdmin,
      };

      updatedUsers.push(existingUser);
      showToast(`¡Tu cuenta ha sido creada con éxito! Modo Admin: ${isAdmin ? 'Activado' : 'Desactivado'}`);
    } else {
      if (typeof userData.is_admin === 'boolean' && existingUser.isAdmin !== userData.is_admin) {
        existingUser = { ...existingUser, isAdmin: userData.is_admin };
        updatedUsers = updatedUsers.map(u => u.id === existingUser?.id ? existingUser : u);
      }
      showToast(`¡Bienvenido de vuelta, ${existingUser.name}!`);
    }

    // Recalculate ranking with new user included
    const sortedAndRanked = updateRanking(updatedUsers, matches, predictions);
    const updatedMe = sortedAndRanked.find(u =>
      userData.id
        ? u.id === userData.id.toString()
        : u.email.toLowerCase() === userData.email.toLowerCase()
    ) || existingUser;

    setUsers(sortedAndRanked);
    setCurrentUser(updatedMe);
    saveToStorage(sortedAndRanked, matches, predictions, notifications);
    localStorage.setItem('qm_current_user', JSON.stringify(updatedMe));

    const userIdNum = Number(updatedMe.id);
    if (!Number.isNaN(userIdNum)) {
      fetchUserPredictions(userIdNum);
    }
    
    setRoute(updatedMe.isAdmin ? 'admin' : 'dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('qm_current_user');
    setRoute('landing');
    showToast('Sesión de quiniela cerrada correctamente.', 'info');
  };

  useEffect(() => {
    if (!apiConnected || !currentUser) return;

    const userId = Number(currentUser.id);
    if (Number.isNaN(userId)) return;

    fetchUserPredictions(userId);
  }, [apiConnected, currentUser]);

  useEffect(() => {
    if (!currentUser || users.length === 0) return;

    const rankedUser = users.find(u => u.id === currentUser.id);
    if (!rankedUser) return;

    if (rankedUser.currentPosition !== currentUser.currentPosition || rankedUser.points !== currentUser.points) {
      const updatedMe = {
        ...currentUser,
        currentPosition: rankedUser.currentPosition,
        points: rankedUser.points,
        correctScoresCount: rankedUser.correctScoresCount,
        bonusPoints: rankedUser.bonusPoints,
        matchesPredictedCount: rankedUser.matchesPredictedCount
      };

      setCurrentUser(updatedMe);
      localStorage.setItem('qm_current_user', JSON.stringify(updatedMe));
    }
  }, [users, currentUser]);

  // 3. User Prediction Actions
  const handleSavePrediction = async (matchId: string, homePredict: number, awayPredict: number) => {
    if (!currentUser) return;

    const userIdNum = Number(currentUser.id);
    const existingIndex = predictions.findIndex(
      p => p.userId === currentUser.id && p.matchId === matchId
    );

    let updatedPredictions = [...predictions];
    let savedPrediction: Prediction | null = null;

    if (!Number.isNaN(userIdNum)) {
      try {
        const dbPrediction = await api.savePrediction(Number(matchId), homePredict, awayPredict, userIdNum);
        savedPrediction = mapPrediction(dbPrediction);

        if (existingIndex > -1) {
          updatedPredictions[existingIndex] = savedPrediction;
        } else {
          updatedPredictions.push(savedPrediction);
        }

        showToast('Predicción guardada en el servidor');
      } catch (error) {
        console.warn('No se pudo guardar la predicción en la API, usando guardado local', error);
      }
    }

    if (!savedPrediction) {
      if (existingIndex > -1) {
        updatedPredictions[existingIndex] = {
          ...updatedPredictions[existingIndex],
          homePredict,
          awayPredict,
          savedAt: new Date().toISOString()
        };
      } else {
        updatedPredictions.push({
          id: `pred_${currentUser.id}_${matchId}`,
          userId: currentUser.id,
          matchId,
          homePredict,
          awayPredict,
          savedAt: new Date().toISOString(),
          pointsGained: 0
        });
      }

      showToast('Predicción guardada localmente', 'info');
    }

    setPredictions(updatedPredictions);
    
    const scoreRankedUsers = updateRanking(users, matches, updatedPredictions);
    setUsers(scoreRankedUsers);

    const updatedMe = scoreRankedUsers.find(u => u.id === currentUser.id);
    if (updatedMe) {
      setCurrentUser(updatedMe);
      localStorage.setItem('qm_current_user', JSON.stringify(updatedMe));
    }

    saveToStorage(scoreRankedUsers, matches, updatedPredictions, notifications);
  };

  const refreshBackendData = async () => {
    try {
      const [apiUsersResponse, apiMatches, apiTeams] = await Promise.all([
        api.getRanking(1),
        api.getMatches(),
        api.getTeams()
      ]);

      const mappedUsers = apiUsersResponse.data.map(mapUser);
      const mappedMatches = apiMatches.map(m => mapMatch(m, apiTeams));

      setUsers(mappedUsers);
      setMatches(mappedMatches);

      if (currentUser) {
        const userId = Number(currentUser.id);
        if (!Number.isNaN(userId)) {
          const apiPredictions = await api.getPredictions(userId);
          const mappedPredictions = apiPredictions.map(mapPrediction);
          setPredictions(mappedPredictions);
          saveToStorage(mappedUsers, mappedMatches, mappedPredictions, notifications);
        } else {
          saveToStorage(mappedUsers, mappedMatches, predictions, notifications);
        }
      } else {
        saveToStorage(mappedUsers, mappedMatches, predictions, notifications);
      }

      if (currentUser) {
        const refreshedCurrentUser = mappedUsers.find(u => u.id === currentUser.id);
        if (refreshedCurrentUser) {
          setCurrentUser(refreshedCurrentUser);
          localStorage.setItem('qm_current_user', JSON.stringify(refreshedCurrentUser));
        }
      }
    } catch (error) {
      console.warn('No se pudo refrescar datos desde el backend', error);
    }
  };

  // 4. Admin updates and notifications callbacks
  const handleAddNotification = (text: string, type: 'info' | 'success' | 'alert' | 'goal') => {
    const newNotif: RealtimeNotification = {
      id: `notif_${Date.now()}`,
      text,
      type,
      timestamp: new Date().toISOString()
    };

    const updatedNotifs = [newNotif, ...notifications];
    setNotifications(updatedNotifs);
    saveToStorage(users, matches, predictions, updatedNotifs);

    // Alert sound or gentle whistle chime if possible, plus toaster
    showToast(text, type === 'goal' ? 'success' : type);
  };

  const handleRefreshCalculations = () => {
    // Re-run global ranking recalculation across all users models
    const sortedAndRanked = updateRanking(users, matches, predictions);
    setUsers(sortedAndRanked);

    if (currentUser) {
      const updatedMe = sortedAndRanked.find(u => u.id === currentUser.id);
      if (updatedMe) {
        setCurrentUser(updatedMe);
        localStorage.setItem('qm_current_user', JSON.stringify(updatedMe));
      }
    }

    saveToStorage(sortedAndRanked, matches, predictions, notifications);
    showToast('¡Clasificación mundial y estadísticas recalculadas correctamente!');
  };


  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 selection:bg-emerald-500 selection:text-white font-sans relative">
      
      {/* Absolute floating notifications toast alerts */}
      {globalToast && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-white border border-emerald-500/30 p-4 rounded-2xl shadow-xl flex items-start gap-3 animate-slideIn select-none text-slate-900">
          <div className="shrink-0 w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="flex-1">
            <span className="block text-[9px] font-mono tracking-widest text-[#10b981] font-bold uppercase">ALERTA EN VIVO</span>
            <p className="text-xs text-slate-705 font-semibold leading-normal mt-0.5">{globalToast.text}</p>
          </div>
        </div>
      )}

      {/* Screen 1: Public Landing Page */}
      {route === 'landing' && (
        <LandingPage
          topUsers={users}
          onStart={() => {
            setRoute('register');
          }}
          onGoToLogin={() => {
            setRoute('login');
          }}
          onGoToRegister={() => {
            setRoute('register');
          }}
        />
      )}

      {/* Screen 2: Login form */}
      {route === 'login' && (
        <LoginRegister
          initialIsRegistering={false}
          onLoginSuccess={handleAuthSuccess}
          onBackToLanding={() => setRoute('landing')}
        />
      )}

      {/* Screen 3: Register form */}
      {route === 'register' && (
        <LoginRegister
          initialIsRegistering={true}
          onLoginSuccess={handleAuthSuccess}
          onBackToLanding={() => setRoute('landing')}
        />
      )}

      {/* Screen 4: Main Logged In Workspace (User View) */}
      {route === 'dashboard' && currentUser && (
        <div className="pb-16 animate-fadeIn">
          <Navbar
            currentUser={currentUser}
            isViewAdmin={false}
            onSwitchView={() => setRoute('admin')}
            notifications={notifications}
            onLogout={handleLogout}
          />

          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            <div className="grid grid-cols-1 gap-6">
              <GroupMatches
                matches={matches}
                predictions={predictions}
                onSavePrediction={handleSavePrediction}
              />
            </div>
          </main>
        </div>
      )}

      {/* Screen 5: Admin Workspace (Admin View) */}
      {route === 'admin' && currentUser && currentUser.isAdmin && (
        <div className="pb-16 animate-fadeIn">
          <Navbar
            currentUser={currentUser}
            isViewAdmin={true}
            onSwitchView={() => setRoute('dashboard')}
            notifications={notifications}
            onLogout={handleLogout}
          />

          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            <div className="grid grid-cols-1 gap-6">
              <AdminPanel
                matches={matches}
                setMatches={(val) => {
                  setMatches(val);
                  // Autosave changes
                  const upcomingMatches = typeof val === 'function' ? val(matches) : val;
                  localStorage.setItem('qm_matches', JSON.stringify(upcomingMatches));
                }}
                predictions={predictions}
                setPredictions={setPredictions}
                users={users}
                setUsers={setUsers}
                onAddNotification={handleAddNotification}
                onRefreshCalculations={handleRefreshCalculations}
                onRefreshBackendData={refreshBackendData}
              />
            </div>
          </main>
        </div>
      )}

    </div>
  );
}
