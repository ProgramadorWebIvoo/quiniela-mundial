/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { api } from '../services/api';
import { Match, Team, Prediction, User } from '../types';
import { TEAMS } from '../data/mockData';
import RankingTable from './RankingTable';
import { Edit3, Check, RefreshCw, Layers, Trophy, Bell, Send, Lock, PlusCircle } from 'lucide-react';

interface AdminPanelProps {
  matches: Match[];
  setMatches: React.Dispatch<React.SetStateAction<Match[]>>;
  predictions: Prediction[];
  setPredictions: React.Dispatch<React.SetStateAction<Prediction[]>>;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  onAddNotification: (text: string, type: 'info' | 'success' | 'alert' | 'goal') => void;
  onRefreshCalculations: () => void;
  onRefreshBackendData: () => Promise<void>;
}

export default function AdminPanel({
  matches,
  setMatches,
  predictions,
  setPredictions,
  users,
  setUsers,
  onAddNotification,
  onRefreshCalculations,
  onRefreshBackendData
}: AdminPanelProps) {
  
  const [adminTab, setAdminTab] = useState<'results' | 'ranking' | 'notifications' | 'create'>('results');
  
  // Custom Create Match State
  const [homeTeamId, setHomeTeamId] = useState('BRA');
  const [awayTeamId, setAwayTeamId] = useState('ARG');
  const [group, setGroup] = useState<'A'|'B'|'C'|'D'|'E'|'F'|'G'|'H'>('A');
  const [dateStr, setDateStr] = useState('2026-06-25T15:00:00');
  const [createMsg, setCreateMsg] = useState('');

  // Editing state
  const [editMatchId, setEditMatchId] = useState<string | null>(null);
  const [homeScoreInput, setHomeScoreInput] = useState('');
  const [awayScoreInput, setAwayScoreInput] = useState('');

  // Notifications formulation state
  const [notifText, setNotifText] = useState('');
  const [notifCategory, setNotifCategory] = useState<'info' | 'success' | 'alert' | 'goal'>('info');
  const [notifSuccessMsg, setNotifSuccessMsg] = useState('');

  const [calcSuccessMsg, setCalcSuccessMsg] = useState('');

  const resolveTeam = (match: Match, side: 'home' | 'away'): Team => {
    const team = side === 'home' ? (match.home_team ?? match.homeTeam) : (match.away_team ?? match.awayTeam);
    const teamId = side === 'home'
      ? (match.home_team_id ?? match.homeTeamId ?? match.homeTeam?.id ?? match.home_team?.id)
      : (match.away_team_id ?? match.awayTeamId ?? match.awayTeam?.id ?? match.away_team?.id);

    if (team) return team;
    if (teamId) return TEAMS.find(t => t.id === teamId) || { id: teamId, name: teamId, code: teamId, flagEmoji: '🏳️' };
    return { id: 'NA', name: 'Sin equipo', code: 'N/A', flagEmoji: '🏳️' };
  };

  const renderTeamBadge = (team: Team) => (
    <div className="flex items-center gap-2">
      {team.flagUrl ? (
        <img
          src={team.flagUrl}
          alt={`${team.name} bandera`}
          className="w-5 h-4 rounded-sm object-cover"
        />
      ) : (
        <span className="text-base select-none">{team.flagEmoji}</span>
      )}
      <span className="font-bold text-white text-[11px] md:text-xs truncate max-w-[90px]">
        {team.name}
      </span>
    </div>
  );

  const handleCreateMatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (homeTeamId === awayTeamId) {
      setCreateMsg('El equipo de casa y de visita no pueden ser el mismo.');
      return;
    }

    const newMatch: Match = {
      id: `m_${Date.now()}`,
      homeTeamId,
      awayTeamId,
      homeTeamScore: null,
      awayTeamScore: null,
      group,
      dateStr,
      status: 'Disponible'
    };

    setMatches(prev => [...prev, newMatch]);
    setCreateMsg('¡Partido creado con éxito en el fixture de la quiniela!');
    
    const hTeam = TEAMS.find(t => t.id === homeTeamId) || { id: homeTeamId, name: homeTeamId, code: homeTeamId, flagEmoji: '🏳️' };
    const aTeam = TEAMS.find(t => t.id === awayTeamId) || { id: awayTeamId, name: awayTeamId, code: awayTeamId, flagEmoji: '🏳️' };
    
    onAddNotification(
      `Nuevo partido agendado: ${hTeam.name} vs ${aTeam.name} (Grupo ${group}). ¡Prepara tus predicciones!`,
      'info'
    );

    setTimeout(() => setCreateMsg(''), 4000);
  };

  const startEditResult = (m: Match) => {
    setEditMatchId(m.id);
    setHomeScoreInput(m.homeTeamScore !== null ? m.homeTeamScore.toString() : '0');
    setAwayScoreInput(m.awayTeamScore !== null ? m.awayTeamScore.toString() : '0');
  };

  const saveEditedResult = async (matchId: string) => {
    const hScore = homeScoreInput !== '' ? parseInt(homeScoreInput, 10) : 0;
    const aScore = awayScoreInput !== '' ? parseInt(awayScoreInput, 10) : 0;

    try {
      await api.saveMatchResult(Number(matchId), hScore, aScore);
      setEditMatchId(null);

      const match = matches.find(m => m.id === matchId);
      if (match) {
        const hTeam = resolveTeam(match, 'home');
        const aTeam = resolveTeam(match, 'away');
        onAddNotification(
          `Marcador CARGADO oficialmente: ${hTeam.name} ${hScore} - ${aScore} ${aTeam.name}. Se han actualizado las posiciones.`,
          'goal'
        );
      }

      await onRefreshBackendData();
      onRefreshCalculations();
    } catch (error) {
      onAddNotification('No se pudo guardar el resultado del partido. Intenta nuevamente.', 'alert');
      console.error('Error saving match result:', error);
    }
  };

  const handleToggleLockMatchStatus = (matchId: string, currentStatus: 'Disponible' | 'Bloqueado' | 'Finalizado') => {
    const nextStatus = currentStatus === 'Disponible' ? 'Bloqueado' : 'Disponible';
    setMatches(prev => prev.map(m => {
      if (m.id === matchId) {
        return {
          ...m,
          status: nextStatus
        };
      }
      return m;
    }));

    const matchObj = matches.find(m => m.id === matchId);
    if (matchObj) {
      const hTeam = resolveTeam(matchObj, 'home');
      const aTeam = resolveTeam(matchObj, 'away');
      onAddNotification(
        `El cotejo de ${hTeam.name} vs ${aTeam.name} ha sido ${nextStatus === 'Bloqueado' ? 'bloqueado temporalmente' : 'desbloqueado'}.`,
        nextStatus === 'Bloqueado' ? 'alert' : 'info'
      );
    }
  };

  const executeRecalculation = () => {
    onRefreshCalculations();
    setCalcSuccessMsg('¡Clasificaciones, streaks y puntajes de partidos actualizados correctamente!');
    setTimeout(() => setCalcSuccessMsg(''), 4000);
  };

  const submitCustomNotification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifText.trim()) return;

    onAddNotification(notifText.trim(), notifCategory);
    setNotifText('');
    setNotifSuccessMsg('¡Mensaje mundialista enviado y difundido para todos los usuarios!');
    setTimeout(() => setNotifSuccessMsg(''), 4000);
  };

  return (
    <div className="bg-[#1e293b] border border-slate-700/80 rounded-3xl p-6 shadow-2xl animate-fadeIn text-white">
      
      {/* Admin Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/70 pb-5 mb-6">
        <div>
          <span className="px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-400 text-[10px] font-mono uppercase font-bold tracking-widest border border-amber-500/20">
            Administrador del Sistema
          </span>
          <h2 className="font-display font-black text-xl mt-1.5">
            Consola Administrativa de Quinielas
          </h2>
          <p className="text-xs text-slate-300 font-sans mt-0.5">
            Carga marcadores oficiales, vigila el ranking de posiciones y redacta comunicados globales al instante.
          </p>
        </div>

        {/* Sync trigger button */}
        <button
          onClick={executeRecalculation}
          className="py-2.5 px-4.5 text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-slate-950 rounded-xl transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Recalcular Puntos
        </button>
      </div>

      {calcSuccessMsg && (
        <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-2 animate-bounce">
          <Check className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
          <p className="text-xs text-emerald-300 font-medium">{calcSuccessMsg}</p>
        </div>
      )}

      {/* Admin Tabs */}
      <div className="flex flex-wrap gap-1.5 bg-[#0f172a] p-1.5 rounded-2xl border border-slate-800 mb-6">
        <button
          onClick={() => setAdminTab('results')}
          className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition-all min-w-[120px] flex items-center justify-center gap-1.5 cursor-pointer ${
            adminTab === 'results' ? 'bg-[#334155] text-white border border-slate-600' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-emerald-400" />
          Cargar Marcadores ({matches.length})
        </button>
        <button
          onClick={() => setAdminTab('ranking')}
          className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition-all min-w-[120px] flex items-center justify-center gap-1.5 cursor-pointer ${
            adminTab === 'ranking' ? 'bg-[#334155] text-white border border-slate-600' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Trophy className="w-3.5 h-3.5 text-amber-400" />
          Ver Ranking General
        </button>
        <button
          onClick={() => setAdminTab('notifications')}
          className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition-all min-w-[120px] flex items-center justify-center gap-1.5 cursor-pointer ${
            adminTab === 'notifications' ? 'bg-[#334155] text-white border border-slate-600' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Bell className="w-3.5 h-3.5 text-sky-400" />
          Redactar Notificación
        </button>
        <button
          onClick={() => setAdminTab('create')}
          className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition-all min-w-[120px] flex items-center justify-center gap-1.5 cursor-pointer ${
            adminTab === 'create' ? 'bg-[#334155] text-white border border-slate-600' : 'text-slate-400 hover:text-white'
          }`}
        >
          <PlusCircle className="w-3.5 h-3.5 text-rose-450" />
          Programar Partido
        </button>
      </div>

      {/* SUB-SECTION 1: CARGAR RESULTADOS DE CADA PARTIDO */}
      {adminTab === 'results' && (
        <div className="space-y-4">
          <div className="bg-[#0f172a] rounded-2xl border border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-800 text-left">
                <thead className="bg-[#1e293b]/50 text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                  <tr>
                    <th scope="col" className="px-5 py-3">Grupo</th>
                    <th scope="col" className="px-5 py-3 text-center">Encuentro Deportivo</th>
                    <th scope="col" className="px-5 py-3 text-center">Marcador Oficial</th>
                    <th scope="col" className="px-5 py-3 w-40 text-right">Controles</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 font-sans text-xs">
                  {matches.map(m => {
                    const hTeam = resolveTeam(m, 'home');
                    const aTeam = resolveTeam(m, 'away');
                    const isEditing = editMatchId === m.id;

                    return (
                      <tr key={m.id} className="hover:bg-slate-800/20 transition-colors">
                        <td className="px-5 py-3.5 font-mono font-bold text-slate-400">
                          Grupo {m.group}
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center justify-center gap-1.5 md:gap-3">
                            {renderTeamBadge(hTeam)}
                            <span className="text-slate-500 font-mono text-[9px] uppercase">vs</span>
                            {renderTeamBadge(aTeam)}
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex justify-center">
                            {isEditing ? (
                              <div className="flex items-center gap-1 bg-[#1e293b] p-1 rounded-lg border border-emerald-500 w-24">
                                <input
                                  type="number"
                                  value={homeScoreInput}
                                  onChange={(e) => setHomeScoreInput(e.target.value)}
                                  className="w-8 h-7 rounded bg-slate-950 text-center font-black text-white text-xs focus:outline-none"
                                  min={0}
                                />
                                <span className="text-slate-450">-</span>
                                <input
                                  type="number"
                                  value={awayScoreInput}
                                  onChange={(e) => setAwayScoreInput(e.target.value)}
                                  className="w-8 h-7 rounded bg-slate-950 text-center font-black text-white text-xs focus:outline-none"
                                  min={0}
                                />
                              </div>
                            ) : m.homeTeamScore !== null ? (
                              <span className="px-2.5 py-1 bg-emerald-500/15 text-emerald-400 font-mono font-black rounded border border-emerald-500/20 text-xs">
                                {m.homeTeamScore} - {m.awayTeamScore}
                              </span>
                            ) : (
                              <span className="text-xs px-2 py-0.5 bg-[#1e293b] text-slate-450 font-mono rounded">Por disputarse</span>
                            )}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right space-x-1">
                          {isEditing ? (
                            <button
                              onClick={() => saveEditedResult(m.id)}
                              className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black px-3.5 py-1 rounded-lg transition-all text-[11px] cursor-pointer"
                            >
                              Guardar
                            </button>
                          ) : (
                            <div className="flex justify-end gap-1.5">
                              <button
                                onClick={() => startEditResult(m)}
                                className="bg-[#1f2937] hover:bg-[#374151] text-slate-200 px-2.5 py-1 rounded text-[10px] font-bold border border-slate-700 cursor-pointer"
                              >
                                {m.homeTeamScore !== null ? 'Editar' : 'Cargar resultado'}
                              </button>
                              <button
                                onClick={() => handleToggleLockMatchStatus(m.id, m.status)}
                                className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold border ${
                                  m.status === 'Bloqueado'
                                    ? 'bg-rose-500/10 text-rose-400 border-rose-500/20 hover:bg-rose-500/25'
                                    : 'bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/25'
                                }`}
                              >
                                {m.status === 'Bloqueado' ? 'Abrir' : 'Bloquear'}
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-SECTION 2: MOSTRAR RANKING DE PARTICIPANTES (IN ADMIN SCREEN) */}
      {adminTab === 'ranking' && (
        <div className="space-y-4 bg-white text-slate-900 p-5 rounded-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-display font-black text-sm text-slate-900 uppercase tracking-tight">
              Tabla Auditora de Posiciones
            </h3>
            <span className="text-[10px] font-mono bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-black">
              {users.length} Participantes
            </span>
          </div>
          
          {/* Embed the standard robust RankingTable component directly inside the admin panel! */}
          <RankingTable
            users={users}
            currentUser={{ id: '', name: '', lastName: '', email: '', points: 0, isAdmin: false } as any}
          />
        </div>
      )}

      {/* SUB-SECTION 3: SECCION PARA REDACTAR CONTENIDO DE LAS NOTIFICACIONES */}
      {adminTab === 'notifications' && (
        <div className="bg-[#0f172a] p-6 rounded-2xl border border-slate-800">
          <h3 className="font-display font-bold text-sm mb-1.5 flex items-center gap-1.5 text-white">
            <Bell className="w-4 h-4 text-sky-400" /> Redacción de Contenidos & Avisos en Tiempo Real
          </h3>
          <p className="text-xs text-slate-400 mb-4">
            Escribe un mensaje de difusión que aparecerá de forma inmediata en las pantallas de todos los participantes de la quiniela.
          </p>

          {notifSuccessMsg && (
            <div className="mb-4 p-3 rounded-lg bg-sky-500/15 border border-sky-500/30 text-xs text-sky-350 font-bold">
              {notifSuccessMsg}
            </div>
          )}

          <form onSubmit={submitCustomNotification} className="space-y-4">
            <div>
              <label className="block text-[10px] font-mono font-bold uppercase text-slate-400 mb-1">
                Tipo / Categoría de Aviso
              </label>
              <select
                value={notifCategory}
                onChange={(e) => setNotifCategory(e.target.value as any)}
                className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white uppercase font-mono tracking-wider focus:outline-none focus:border-sky-500"
              >
                <option value="info">📢 Informativo (Azul)</option>
                <option value="success">🎉 Éxito / Felicitación (Verde)</option>
                <option value="alert">⚠️ Advertencia / Partido Bloqueado (Mesa)</option>
                <option value="goal">🎯 ¡Golazo o Modificación en Vivo! (Teal)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold uppercase text-slate-400 mb-1">
                Contenido del Aviso
              </label>
              <textarea
                value={notifText}
                onChange={(e) => setNotifText(e.target.value)}
                placeholder="Escribe el mensaje aquí... Ej: ¡GOL de Argentina! Lionel Messi abre el marcador al minuto 23'. El ranking se calculará de inmediato."
                className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white h-24 placeholder-slate-500 focus:outline-none focus:border-sky-500"
                maxLength={250}
                required
              />
              <span className="block text-right text-[10px] text-slate-500 mt-1 font-mono">
                {250 - notifText.length} caracteres disponibles
              </span>
            </div>

            <div>
              <button
                type="submit"
                className="py-2 px-5 bg-sky-500 hover:bg-sky-600 text-slate-950 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer ml-auto"
              >
                <Send className="w-3 h-3" />
                Difundir Comunicado
              </button>
            </div>
          </form>
        </div>
      )}

      {/* PROGRAM RE-SCHEDULE MATCH */}
      {adminTab === 'create' && (
        <form onSubmit={handleCreateMatch} className="bg-[#0f172a] p-6 rounded-2xl border border-slate-800 space-y-4">
          {createMsg && (
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-300 font-bold">
              {createMsg}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase mb-1">Local</label>
              <select
                value={homeTeamId}
                onChange={(e) => setHomeTeamId(e.target.value)}
                className="w-full bg-[#1e293b] border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none"
              >
                {TEAMS.map(t => (
                  <option key={t.id} value={t.id}>{t.flagEmoji} {t.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase mb-1">Visita</label>
              <select
                value={awayTeamId}
                onChange={(e) => setAwayTeamId(e.target.value)}
                className="w-full bg-[#1e293b] border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none"
              >
                {TEAMS.map(t => (
                  <option key={t.id} value={t.id}>{t.flagEmoji} {t.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase mb-1">Grupo</label>
              <select
                value={group}
                onChange={(e) => setGroup(e.target.value as any)}
                className="w-full bg-[#1e293b] border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none"
              >
                {(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] as const).map(g => (
                  <option key={g} value={g}>Grupo {g}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase mb-1">Fecha y Hora</label>
              <input
                type="datetime-local"
                value={dateStr}
                onChange={(e) => setDateStr(e.target.value)}
                className="w-full bg-[#1e293b] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="py-2.5 px-4 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-lg text-xs transition-colors flex ml-auto"
          >
            Programar Partido
          </button>
        </form>
      )}

    </div>
  );
}
