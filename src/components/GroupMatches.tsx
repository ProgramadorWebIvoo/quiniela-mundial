/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Match, Team, Prediction } from '../types';
import { TEAMS } from '../data/mockData';
import { Lock, Check, Save, Sparkles, Search, Calendar, Landmark, AlertCircle } from 'lucide-react';

interface GroupMatchesProps {
  matches: Match[];
  predictions: Prediction[];
  onSavePrediction: (matchId: string, homePredict: number, awayPredict: number) => void;
}

export default function GroupMatches({
  matches,
  predictions,
  onSavePrediction
}: GroupMatchesProps) {
  
  // Track temporary local input states before saving
  const [localInputs, setLocalInputs] = useState<{
    [matchId: string]: { home: string; away: string }
  }>({});

  // Track which match IDs were just saved to show the dynamic feedback
  const [savedFeedbacks, setSavedFeedbacks] = useState<{ [matchId: string]: boolean }>({});

  // Local filters
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'TODOS' | 'DISPONIBLES' | 'FINALIZADOS'>('TODOS');
  const [selectedDay, setSelectedDay] = useState<string>('TODOS');

  const resolveTeam = (match: Match, side: 'home' | 'away'): Team => {
    const team = side === 'home' ? (match.home_team ?? match.homeTeam) : (match.away_team ?? match.awayTeam);
    const teamId = side === 'home' ? (match.home_team_id ?? match.homeTeamId) : (match.away_team_id ?? match.awayTeamId);

    if (team) return team;
    if (teamId) return TEAMS.find(t => t.id === teamId) || { id: teamId, name: teamId, code: teamId, flagEmoji: '🏳️' };
    return { id: 'NA', name: 'Sin equipo', code: 'N/A', flagEmoji: '🏳️' };
  };

  // Enforce lock if status says 'Bloqueado' or 'Finalizado' or if the match time is in the past
  const isMatchLocked = (match: Match): boolean => {
    if (match.status === 'Bloqueado' || match.status === 'Finalizado') {
      return true;
    }
    const startTime = new Date(match.dateStr).getTime();
    const now = new Date().getTime();
    return now >= startTime;
  };

  // Extract all unique dates from matches and sort them chronologically to build the "Filter by Day" selector
  const uniqueDays = useMemo(() => {
    const datesSet = new Set<string>();
    matches.forEach(m => {
      if (m.dateStr) {
        // Grab YYYY-MM-DD
        const datePart = m.dateStr.substring(0, 10);
        datesSet.add(datePart);
      }
    });

    return Array.from(datesSet).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
  }, [matches]);

  // Translate a date key like "2026-06-11" to a warm Spanish text representation
  const formatDayLabel = (dateKey: string) => {
    const parts = dateKey.split('-');
    if (parts.length < 3) return dateKey;
    const day = parseInt(parts[2], 10);
    const monthNum = parseInt(parts[1], 10);
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    return `${day} ${months[monthNum - 1] || 'Jun'}`;
  };

  const handleInputChange = (matchId: string, side: 'home' | 'away', val: string) => {
    // Only allow numeric digits
    const cleaned = val.replace(/[^0-9]/g, '');
    setLocalInputs(prev => ({
      ...prev,
      [matchId]: {
        ...prev[matchId],
        [side]: cleaned
      }
    }));
  };

  const handleSave = (matchId: string, match: Match) => {
    if (isMatchLocked(match)) return;

    const input = localInputs[matchId];
    const existingPred = predictions.find(p => p.matchId === matchId);

    let hPredict = 0;
    let aPredict = 0;

    if (input) {
      hPredict = input.home !== '' ? parseInt(input.home, 10) : 0;
      aPredict = input.away !== '' ? parseInt(input.away, 10) : 0;
    } else if (existingPred) {
      hPredict = existingPred.homePredict ?? 0;
      aPredict = existingPred.awayPredict ?? 0;
    }

    onSavePrediction(matchId, hPredict, aPredict);

    // Trigger visual success message
    setSavedFeedbacks(prev => ({ ...prev, [matchId]: true }));
    setTimeout(() => {
      setSavedFeedbacks(prev => ({ ...prev, [matchId]: false }));
    }, 2000);
  };

  // Filter & Search Matches
  const filteredMatches = matches.filter(match => {
    // 1. Day of month filter
    if (selectedDay !== 'TODOS') {
      const matchDayKey = match.dateStr.substring(0, 10);
      if (matchDayKey !== selectedDay) {
        return false;
      }
    }

    // 2. Status filter
    if (statusFilter !== 'TODOS') {
      const locked = isMatchLocked(match);
      if (statusFilter === 'DISPONIBLES' && (match.status !== 'Disponible' || locked)) {
        return false;
      }
      if (statusFilter === 'FINALIZADOS' && match.status !== 'Finalizado') {
        return false;
      }
    }

    // 3. Search query filter
    if (searchTerm.trim() !== '') {
      const query = searchTerm.toLowerCase();
      const homeTeam = resolveTeam(match, 'home');
      const awayTeam = resolveTeam(match, 'away');
      
      const homeMatch = homeTeam.name.toLowerCase().includes(query) || homeTeam.code.toLowerCase().includes(query);
      const awayMatch = awayTeam.name.toLowerCase().includes(query) || awayTeam.code.toLowerCase().includes(query);
      const groupMatch = `grupo ${match.group}`.toLowerCase().includes(query);

      if (!homeMatch && !awayMatch && !groupMatch) {
        return false;
      }
    }

    return true;
  });

  return (
    <div className="space-y-6 select-none animate-fadeIn">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#1e293b] p-4.5 rounded-2xl border border-slate-700/60 shadow-md">
        <div>
          <h2 className="font-display font-black text-lg text-white tracking-tight flex items-center gap-2">
            <span className="p-1 px-2 rounded-md bg-emerald-500 text-slate-950 font-bold text-xs">FÚTBOL</span>
            Pronósticos y Resultados de la Copa
          </h2>
          <p className="text-slate-350 text-xs font-sans mt-1">
            Ingresa tus marcadores previstos antes de que inicien los partidos y suma puntos en vivo.
          </p>
        </div>

        {/* Global info status references */}
        <div className="flex flex-wrap gap-1.5 text-[9px] font-mono font-bold uppercase">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#10172a] text-[#34d399] border border-slate-700">
            <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" /> Activo
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#10172a] text-[#fbbf24] border border-slate-700">
            <Lock className="w-2.5 h-2.5" /> Cerrado
          </span>
        </div>
      </div>

      {/* FILTER & FILTER BY DAY CONTAINER */}
      <div className="bg-[#111827] border border-slate-800 p-5 rounded-3xl shadow-xl space-y-4">
        
        {/* Row 1: Search and Quick State Tabs */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-500" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar país o selección nacional..."
              className="w-full bg-[#1f2937] border border-slate-700 focus:border-emerald-500 rounded-2xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-all shadow-inner"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 shrink-0">
            {(['TODOS', 'DISPONIBLES', 'FINALIZADOS'] as const).map(status => {
              const label = status === 'TODOS' ? 'Todos' : status === 'DISPONIBLES' ? 'Para Pronosticar' : 'Resultados';
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 text-[11px] font-bold rounded-xl transition-all shrink-0 cursor-pointer ${
                    active
                      ? 'bg-emerald-500 text-slate-950 shadow-md font-black'
                      : 'bg-[#1f2937] hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-700'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

        </div>

        {/* Row 2: Chronological Horizontal Sliding Day Selector (DYNAMIC CHRONOMETER) */}
        <div className="border-t border-slate-800/80 pt-3">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[10px] font-mono font-black uppercase text-slate-400 tracking-wider">
              Filtrar por Día de Partido:
            </span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent select-none">
            
            {/* option for ALL days */}
            <button
              onClick={() => setSelectedDay('TODOS')}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl shrink-0 cursor-pointer border transition-all ${
                selectedDay === 'TODOS'
                  ? 'bg-white text-slate-950 border-white shadow-sm font-extrabold'
                  : 'bg-[#1f2937] hover:bg-[#374151] text-slate-300 border-slate-700'
              }`}
            >
              📅 Todos los días
            </button>

            {uniqueDays.map((day, index) => {
              const isActive = selectedDay === day;
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-xl shrink-0 cursor-pointer border transition-all ${
                    isActive
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md font-black'
                      : 'bg-[#1f2937] hover:bg-[#374151] text-slate-300 border-slate-700'
                  }`}
                >
                  Día {index + 1}: {formatDayLabel(day)}
                </button>
              );
            })}

          </div>
        </div>

      </div>

      {/* CONTINUOUS DIRECT MATCHES GRID - Styled mimicking the attached layout (4 column format if wide screen) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredMatches.length === 0 ? (
          <div className="p-12 text-center text-slate-440 bg-[#111827] border border-slate-800 rounded-3xl col-span-full">
            <p className="text-xs font-medium text-slate-400">Ningún partido coincide con los filtros seleccionados para este día/equipo.</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('TODOS');
                setSelectedDay('TODOS');
              }}
              className="mt-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 underline cursor-pointer"
            >
              Limpiar filtros y ver todos
            </button>
          </div>
        ) : (
          filteredMatches.map(match => {
            const teamHome = resolveTeam(match, 'home');
            const teamAway = resolveTeam(match, 'away');
            const locked = isMatchLocked(match);
            
            // Get user's saved prediction (prefer global `predictions` prop)
            let pred = predictions.find(p => p.matchId === match.id);

            // Fallback: if backend returned nested predictions on the match, use the first one
            if (!pred && Array.isArray((match as any).predictions) && (match as any).predictions.length > 0) {
              const dbPred = (match as any).predictions[0];
              pred = {
                id: dbPred.id ? dbPred.id.toString() : `pred_${dbPred.user_id}_${dbPred.match_id}`,
                userId: dbPred.user_id ? dbPred.user_id.toString() : '',
                matchId: dbPred.match_id ? dbPred.match_id.toString() : match.id,
                homePredict: dbPred.home_goals_pred,
                awayPredict: dbPred.away_goals_pred,
                savedAt: dbPred.created_at || new Date().toISOString(),
                pointsGained: dbPred.points_earned ?? 0
              } as Prediction;
            }

            const currentHomeInput = localInputs[match.id]?.home ?? (pred?.homePredict !== null && pred?.homePredict !== undefined ? pred.homePredict?.toString() : '');
            const currentAwayInput = localInputs[match.id]?.away ?? (pred?.awayPredict !== null && pred?.awayPredict !== undefined ? pred.awayPredict?.toString() : '');

            // If a prediction already contains scores, disable the save/update button
            const predHasScores = !!(pred && pred.homePredict !== null && pred.homePredict !== undefined && pred.awayPredict !== null && pred.awayPredict !== undefined);

            // Formatting dates elegantly: prefer `dateStr`, else combine `match_date` + `start_time`.
            let dateSource: string = (match as any).match_date || '';
            if (!dateSource) {
              const md = (match as any).match_date;
              const st = (match as any).match_date;
              if (md && st && st !== md) {
                dateSource = `${md}`;
              } else if (st) {
                dateSource = md;
              } else if (md) {
                dateSource = md;
              }
            }

            // Normalize common DB formats to ISO-like string so `new Date()` parses reliably
            if (dateSource && dateSource.includes(' ') && !dateSource.includes('T')) {
              // convert "YYYY-MM-DD HH:mm:ss" -> "YYYY-MM-DDTHH:mm:ss"
              dateSource = dateSource.replace(' ', 'T');
            }

            const parsed = dateSource ? new Date(dateSource) : new Date(NaN);
            const formattedDate = !isNaN(parsed.getTime())
              ? parsed.toLocaleString('es-ES', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
              : (match as any).dateStr.split(' ')[0] || (match as any).match_date || 'Fecha desconocida';

            return (
              <div
                key={match.id}
                className="rounded-2xl border border-slate-800 bg-[#151b26] hover:bg-[#1a2332] hover:border-slate-700 transition-all overflow-hidden flex flex-col justify-between min-h-[225px] shadow-lg group relative"
              >
                {/* top card header */}
                <div className="bg-[#1f2937]/75 px-4.5 py-2 flex items-center justify-between border-b border-slate-800 shrink-0">
                  <span className="font-mono text-[9px] font-black uppercase text-slate-400 tracking-wider">
                    Grupo {match.group}
                  </span>
                  <span className="text-[9px] text-slate-450 font-mono font-medium">
                    {formattedDate}
                  </span>
                </div>

                {/* center match body (flags & names) */}
                <div className="px-4 py-4.5 flex items-center justify-between flex-1 relative z-10">
                  
                  {/* Left Local Team */}
                  <div className="flex flex-col items-center flex-1 text-center justify-center min-w-0">
                    {teamHome.flagUrl ? (
                      <img
                        src={teamHome.flagUrl}
                        alt={teamHome.name}
                        className="w-9 h-9 rounded-full object-cover mx-auto"
                      />
                    ) : (
                      <span className="text-3.5xl filter drop-shadow select-none" role="img" aria-label={teamHome.name}>
                        {teamHome.flagEmoji}
                      </span>
                    )}
                    <span className="text-[11px] font-black text-slate-205 mt-1.5 truncate w-full px-1 block text-white" title={teamHome.name}>
                      {teamHome.name}
                    </span>
                    <span className="text-[8px] font-mono font-bold text-slate-500 tracking-wider uppercase block mt-0.5">
                      {teamHome.code}
                    </span>
                  </div>

                  {/* VS Middle Hub */}
                  <div className="px-2.5 flex flex-col items-center justify-center shrink-0">
                    {match.status === 'Finalizado' ? (
                      <div className="px-2 py-0.5 bg-emerald-500 text-slate-950 rounded border border-emerald-400 text-[11px] font-extrabold font-mono shadow-md">
                        {match.homeTeamScore} - {match.awayTeamScore}
                      </div>
                    ) : (
                      <span className="text-[9px] font-mono font-black text-slate-500 tracking-widest bg-slate-900 border border-slate-800 px-2 py-1 rounded">
                        VS
                      </span>
                    )}
                  </div>

                  {/* Right Visitor Team */}
                  <div className="flex flex-col items-center flex-1 text-center justify-center min-w-0">
                    {teamAway.flagUrl ? (
                      <img
                        src={teamAway.flagUrl}
                        alt={teamAway.name}
                        className="w-9 h-9 rounded-full object-cover mx-auto"
                      />
                    ) : (
                      <span className="text-3.5xl filter drop-shadow select-none" role="img" aria-label={teamAway.name}>
                        {teamAway.flagEmoji}
                      </span>
                    )}
                    <span className="text-[11px] font-black text-slate-205 mt-1.5 truncate w-full px-1 block text-white" title={teamAway.name}>
                      {teamAway.name}
                    </span>
                    <span className="text-[8px] font-mono font-bold text-slate-500 tracking-wider uppercase block mt-0.5">
                      {teamAway.code}
                    </span>
                  </div>

                </div>

                {/* bottom action / statistics sub-deck */}
                <div className="px-4 pb-4.5 pt-0 shrink-0">
                  {match.status === 'Finalizado' ? (
                    <div className="p-2.5 bg-[#10172a] border border-slate-800 rounded-xl space-y-1 text-center">
                      <span className="inline-flex items-center text-[7.5px] font-mono uppercase bg-slate-800 text-slate-400 px-1.5 py-0.2 rounded font-extrabold">
                        FINALIZADO
                      </span>
                      {pred ? (
                        <div className={`p-1 flex items-center justify-center rounded text-[10px] ${
                          pred.pointsGained > 0
                            ? 'bg-emerald-500/15 border border-emerald-550/30 text-emerald-400 font-bold'
                            : 'bg-slate-800/60 border border-slate-750 text-slate-400'
                        }`}>
                          {pred.pointsGained > 0 ? (
                            <span className="inline-flex items-center gap-0.5">
                              <Sparkles className="w-3 h-3 text-emerald-400 animate-pulse shrink-0" /> ¡Acertaste! (+2 pts)
                            </span>
                          ) : (
                            <span>Tu pronóstico: {pred.homePredict}-{pred.awayPredict}</span>
                          )}
                        </div>
                      ) : (
                        <p className="text-[9px] text-slate-520 italic">Sin predicción registrada</p>
                      )}
                    </div>
                  ) : locked ? (
                    <div className="p-2.5 bg-[#1f2937]/50 border border-slate-800 rounded-xl text-center space-y-1">
                      <span className="inline-flex items-center gap-1 text-[8px] font-mono uppercase bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-full font-bold border border-amber-500/20">
                        <Lock className="w-2.5 h-2.5" /> Picks are closed
                      </span>
                      {pred ? (
                        <p className="text-[10px] text-slate-300 font-medium">
                          Tu marcador: <strong className="text-white">{pred.homePredict} - {pred.awayPredict}</strong>
                        </p>
                      ) : (
                        <p className="text-[9px] text-slate-500 block italic leading-none">No registraste marcador</p>
                      )}
                    </div>
                  ) : (
                    <div className="p-2.5 bg-[#1f2937]/30 border border-slate-800 rounded-xl space-y-2">
                      <div className="flex items-center justify-center gap-2">
                        <input
                          type="text"
                          inputMode="numeric"
                          disabled={locked}
                          value={currentHomeInput}
                          onChange={(e) => handleInputChange(match.id, 'home', e.target.value)}
                          placeholder="-"
                          className="w-10 h-7.5 rounded text-center text-xs font-black bg-slate-900 border border-slate-700 text-white placeholder-slate-600 focus:border-emerald-500 focus:outline-none transition-all disabled:opacity-50"
                          maxLength={2}
                        />
                        
                        <span className="text-slate-550 font-mono font-bold text-xs">-</span>

                        <input
                          type="text"
                          inputMode="numeric"
                          disabled={locked}
                          value={currentAwayInput}
                          onChange={(e) => handleInputChange(match.id, 'away', e.target.value)}
                          placeholder="-"
                          className="w-10 h-7.5 rounded text-center text-xs font-black bg-slate-900 border border-slate-700 text-white placeholder-slate-600 focus:border-emerald-500 focus:outline-none transition-all disabled:opacity-50"
                          maxLength={2}
                        />
                      </div>

                      {savedFeedbacks[match.id] ? (
                        <p className="text-[9.5px] text-emerald-300 bg-emerald-950/80 py-1 rounded text-center font-bold flex items-center justify-center gap-1 border border-emerald-800">
                          <Check className="w-3.5 h-3.5 shrink-0 text-emerald-400" /> ¡Guardado!
                        </p>
                      ) : (
                        <button
                          onClick={() => handleSave(match.id, match)}
                          disabled={predHasScores}
                          title={predHasScores ? 'Predicción ya registrada' : undefined}
                          className={`w-full py-1.5 px-3 font-display font-bold text-[9px] rounded transition-all flex items-center justify-center gap-1 ${predHasScores ? 'bg-slate-700 text-slate-400 cursor-not-allowed opacity-60' : 'bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-slate-950'}`}
                          id={`save-pred-${match.id}`}
                        >
                          <Save className="w-3 h-3 shrink-0" />
                          {pred ? 'Actualizar' : 'Guardar marcador'}
                        </button>
                      )}
                    </div>
                  )}
                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
