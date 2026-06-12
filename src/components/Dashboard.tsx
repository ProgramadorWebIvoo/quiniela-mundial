/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { User, Match, Prediction } from '../types';
import { Award, ShieldAlert, Sparkles, Trophy, Calendar, CheckSquare, Zap, Target } from 'lucide-react';

interface DashboardProps {
  currentUser: User;
  matches: Match[];
  predictions: Prediction[];
  setActiveTab: (tab: 'partidos' | 'ranking' | 'admin') => void;
  setGroupFilter: (group: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H') => void;
}

export default function Dashboard({
  currentUser,
  matches,
  predictions,
  setActiveTab,
  setGroupFilter,
}: DashboardProps) {
  // Count matches stats
  const totalMatches = matches.length;
  const finishedMatches = matches.filter(m => m.status === 'Finalizado').length;
  const pendingMatches = totalMatches - finishedMatches;

  // Track user specific stats
  const userPreds = predictions.filter(p => p.userId === currentUser.id);
  const totalPredicted = userPreds.filter(p => p.homePredict !== null && p.awayPredict !== null).length;
  const currentRank = currentUser.currentPosition || '-';

  // Success rate: correct score predictions divided by played match predictions
  const finishedPredictedMatches = matches.filter(m => m.status === 'Finalizado');
  let userFinishedCorrect = 0;
  let userFinishedPredicted = 0;

  userPreds.forEach(pred => {
    const match = finishedPredictedMatches.find(m => m.id === pred.matchId);
    if (match) {
      userFinishedPredicted++;
      if (pred.homePredict === match.homeTeamScore && pred.awayPredict === match.awayTeamScore) {
        userFinishedCorrect++;
      }
    }
  });

  const accuracyPercent = userFinishedPredicted > 0 
    ? Math.round((userFinishedCorrect / userFinishedPredicted) * 100) 
    : 0;

  // Let's grab the next game that is available to predict
  const futureMatches = matches
    .filter(m => m.status === 'Disponible')
    .sort((a, b) => new Date(a.dateStr).getTime() - new Date(b.dateStr).getTime());
  
  const nextMatch = futureMatches[0];

  return (
    <div className="space-y-8 select-none animate-fadeIn">
      
      {/* Welcome Banner Card */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-850 p-6 sm:p-8 shadow-xl">
        <div className="absolute top-0 right-0 -mt-6 -mr-6 w-52 h-52 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-950 flex items-center justify-center border border-slate-800 shadow-xl relative shrink-0">
              <img 
                src={currentUser.avatarUrl} 
                alt={currentUser.name} 
                className="w-14 h-14 rounded-xl pointer-events-none"
              />
              <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                ✓
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display font-extrabold text-2xl text-white">
                  ¡Hola, {currentUser.name}!
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-mono uppercase font-semibold">
                  Participante
                </span>
              </div>
              <p className="text-sm text-slate-300 font-sans mt-0.5">
                Demuestra tus conocimientos futbolísticos y escala la clasificación mundialista.
              </p>
            </div>
          </div>

          <div className="flex gap-4 w-full md:w-auto">
            <button
              onClick={() => setActiveTab('partidos')}
              className="flex-1 md:flex-none py-3 px-5 font-display font-bold text-sm bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl transition-all shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Cargar Predicciones
            </button>
            <button
              onClick={() => setActiveTab('ranking')}
              className="flex-1 md:flex-none py-3 px-5 font-display font-bold text-sm bg-slate-800/80 hover:bg-slate-700/80 text-white rounded-xl border border-slate-700/50 transition-all flex items-center justify-center gap-2"
            >
              <Trophy className="w-4 h-4 text-emerald-400" />
              Ver Clasificación
            </button>
          </div>
        </div>
      </div>

      {/* Primary Key Stats Box - Styled as Bento Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        {/* Stat 1: Accumulative Score */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl relative overflow-hidden group hover:border-emerald-500/40 hover:shadow-md transition-all shadow-sm text-slate-900">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
          <span className="text-[10px] font-mono font-extrabold text-slate-400 tracking-wider block uppercase">Puntos Totales</span>
          <div className="font-display font-black text-3xl text-slate-900 mt-2 flex items-baseline gap-1">
            {currentUser.points}
            <span className="text-sm font-bold text-emerald-500 font-sans">+12%</span>
          </div>
          <p className="text-[10px] text-slate-400 font-sans mt-4 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-500" /> Actualizado en vivo
          </p>
        </div>

        {/* Stat 2: Current Position */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl relative overflow-hidden group hover:border-emerald-500/40 hover:shadow-md transition-all shadow-sm text-slate-900">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
          <span className="text-[10px] font-mono font-extrabold text-slate-400 tracking-wider block uppercase">Posición Ranking</span>
          <div className="font-display font-black text-3xl text-slate-900 mt-2 flex items-baseline gap-1">
            #{currentRank}
            <span className="text-sm font-bold text-blue-500 font-sans">↑8</span>
          </div>
          <p className="text-[10px] text-slate-400 font-sans mt-4 flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-amber-500" /> De todos los usuarios
          </p>
        </div>

        {/* Stat 3: Matches Predicted */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl relative overflow-hidden group hover:border-emerald-500/40 hover:shadow-md transition-all shadow-sm text-slate-900">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
          <span className="text-[10px] font-mono font-extrabold text-slate-400 tracking-wider block uppercase">Bonos de Día</span>
          <div className="font-display font-black text-3xl text-slate-900 mt-2 flex items-baseline gap-1">
            {currentUser.bonusPoints > 0 ? currentUser.bonusPoints : '0'}
            <span className="text-sm font-bold text-orange-500 font-sans">★</span>
          </div>
          <p className="text-[10px] text-slate-400 font-sans mt-4 flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-orange-500" /> Perfect streaks logrados
          </p>
        </div>

        {/* Stat 4: Accuracy */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl relative overflow-hidden group hover:border-emerald-500/40 hover:shadow-md transition-all shadow-sm text-slate-900">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
          <span className="text-[10px] font-mono font-extrabold text-slate-400 tracking-wider block uppercase">Predicciones Hechas</span>
          <div className="font-display font-black text-3xl text-slate-900 mt-2 flex items-baseline gap-1">
            {totalPredicted}
            <span className="text-xs font-mono text-slate-400 font-normal">/ {totalMatches} juegos</span>
          </div>
          <p className="text-[10px] text-slate-400 font-sans mt-4 flex items-center gap-1">
            <CheckSquare className="w-3.5 h-3.5 text-emerald-500" /> {totalMatches - totalPredicted} por predecir
          </p>
        </div>

      </div>

      {/* Secondary split container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Next Match Predict Fast Panel */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 relative shadow-sm text-slate-900">
          <h3 className="font-display font-black text-base text-slate-900 mb-4">
            Partido más cercano disponible
          </h3>

          {nextMatch ? (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-mono font-bold uppercase">
                  Grupo {nextMatch.group}
                </span>
                <span className="text-[11px] text-slate-500 block mt-2 font-mono">
                  {new Date(nextMatch.dateStr).toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' })}
                </span>
              </div>

              {/* Match View */}
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <span className="block text-2xl">🇦🇷</span>
                  <span className="text-xs font-bold text-slate-800 block mt-1">Argentina</span>
                </div>
                <span className="text-xs font-mono text-slate-400 font-bold">vs</span>
                <div className="text-center">
                  <span className="block text-2xl">🇲🇽</span>
                  <span className="text-xs font-bold text-slate-800 block mt-1">México</span>
                </div>
              </div>

              <div>
                <button
                  onClick={() => {
                    setGroupFilter(nextMatch.group);
                    setActiveTab('partidos');
                  }}
                  className="px-4 py-2 font-display font-bold text-xs bg-white hover:bg-slate-50 text-emerald-600 hover:text-emerald-700 border border-emerald-200 rounded-lg transition-all"
                >
                  Ir al Grupo {nextMatch.group}
                </button>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center text-slate-400 text-sm">
              No hay partidos disponibles próximos para predecir.
            </div>
          )}

          {/* Quick Group Navigator */}
          <div className="mt-6">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono">
              Accesos rápidos por Grupos
            </h4>
            <div className="grid grid-cols-4 sm:grid-cols-4 gap-2">
              {(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] as const).map(g => (
                <button
                  key={g}
                  onClick={() => {
                    setGroupFilter(g);
                    setActiveTab('partidos');
                  }}
                  className="py-2.5 text-center rounded-xl bg-slate-50 border border-slate-150 hover:border-emerald-500 text-xs font-bold text-slate-705 hover:text-emerald-600 transition-all shadow-xs"
                >
                  Grupo {g}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Scoring Guide Recap panel - Styled like the dark design guide bento box */}
        <div className="lg:col-span-5 bg-slate-900 rounded-2xl p-6 text-white overflow-hidden relative shadow-xl shadow-slate-900/15">
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="font-display font-extrabold text-sm text-slate-200 uppercase tracking-widest">
              ¿Cómo puntuar?
            </h3>
            <Zap className="w-4 h-4 text-emerald-400 animate-pulse" />
          </div>

          <div className="space-y-3 font-sans relative z-10">
            <div className="flex items-start gap-3 text-xs">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">2</span>
              <div>
                <p className="font-semibold text-slate-100">Resultado / Marcador Exacto</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Acierto exacto otorga 2 puntos completos.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-xs">
              <span className="w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">3</span>
              <div>
                <p className="font-semibold text-slate-100">Bono por Jornada Perfecta</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Perfect streaks de todos los partidos del día: +3 pts.</p>
              </div>
            </div>
          </div>

          <div className="mt-5 p-3 bg-slate-950/80 rounded-xl border border-slate-800/80 relative z-10">
            <p className="text-[10px] text-slate-400 italic">
              * Recuerda guardar tus predicciones antes de que el partido comience.
            </p>
          </div>

          {/* Background decoration trophy/globe icon */}
          <svg className="absolute -right-4 -bottom-4 w-24 h-24 text-slate-800 opacity-25 rotate-12 pointer-events-none" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"></path>
          </svg>
        </div>

      </div>

    </div>
  );
}
