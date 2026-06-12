/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User } from '../types';
import { Search, Trophy, Medal, ChevronLeft, ChevronRight, RefreshCw, Star } from 'lucide-react';

interface RankingTableProps {
  users: User[];
  currentUser: User;
}

export default function RankingTable({ users, currentUser }: RankingTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 50;

  // Filter users by search query (checks name, lastName, and email)
  const filteredUsers = users.filter((user) => {
    const fullName = `${user.name} ${user.lastName}`.toLowerCase();
    return (
      fullName.includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  // Calculate total pages
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredUsers.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const getMedalColor = (pos: number) => {
    switch (pos) {
      case 1:
        return 'bg-gradient-to-r from-amber-400 to-amber-200 text-slate-950 border-amber-300 ring-2 ring-amber-500/20'; // Gold
      case 2:
        return 'bg-gradient-to-r from-slate-300 to-slate-200 text-slate-950 border-slate-250 ring-2 ring-slate-400/10'; // Silver
      case 3:
        return 'bg-gradient-to-r from-amber-600 to-amber-500 text-white border-amber-500 ring-2 ring-amber-700/10';  // Bronze
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  // Pre-calculate current date for "última actualización" display
  const simulatedLastUpdate = new Date().toLocaleDateString('es-ES', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="space-y-6 select-none animate-fadeIn">
      
      {/* Header and Ticker */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-extrabold text-2xl text-slate-900">Tabla de clasificación</h2>
          <p className="text-slate-500 text-sm font-sans mt-0.5">
            Clasificación general acumulada por puntos. Demuestra tu precisión fecha a fecha.
          </p>
        </div>
        <div className="text-xs text-slate-500 font-mono bg-white px-3 py-1.5 rounded-lg border border-slate-200 flex items-center gap-1.5 shrink-0 self-start md:self-auto shadow-xs">
          <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-500" /> Última actualización: {simulatedLastUpdate}
        </div>
      </div>

      {/* Search Input bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-4.5 w-4.5 text-slate-400" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1); // Reset to page 1 on search
          }}
          placeholder="Buscar por nombre o correo de participante..."
          className="w-full bg-white border border-slate-200 focus:border-emerald-500 rounded-2xl pl-11 pr-4 py-3.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-all shadow-xs"
          id="search-ranking-input"
        />
      </div>

      {/* Main Table view */}
      <div className="overflow-x-auto bg-white border border-slate-200 rounded-3xl shadow-xs">
        <table className="min-w-full divide-y divide-slate-100 text-left">
          <thead className="bg-slate-50 text-[10px] font-mono font-extrabold uppercase tracking-wider text-slate-500">
            <tr>
              <th scope="col" className="px-6 py-4 text-center w-16">Puesto</th>
              <th scope="col" className="px-6 py-4">Participante</th>
              <th scope="col" className="px-6 py-4 text-center">Partidos Predichos</th>
              <th scope="col" className="px-6 py-4 text-center">Marcadores Acertados (2 pts)</th>
              <th scope="col" className="px-6 py-4 text-center">Bono Jornada Perfecta (+3 pts)</th>
              <th scope="col" className="px-6 py-4 text-right">Puntos Acumulados</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-sans text-sm text-slate-800">
            {currentItems.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center p-8 text-slate-400">
                  Ningún participante coincide con tu búsqueda.
                </td>
              </tr>
            ) : (
              currentItems.map((user) => {
                const isSelf = user.id === currentUser.id;
                const position = user.currentPosition || 0;
                const isTopThree = position <= 3;

                return (
                  <tr
                    key={user.id}
                    className={`transition-colors hover:bg-slate-50/40 ${
                      isSelf 
                        ? 'bg-emerald-50/60 ring-2 ring-emerald-500/10' 
                        : 'odd:bg-slate-50/20'
                    }`}
                  >
                    
                    {/* Level / Position Column */}
                    <td className="px-6 py-4 text-center font-display font-medium">
                      <div className="flex justify-center items-center">
                        {isTopThree ? (
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shadow-xs ${getMedalColor(position)} border`}>
                            {position}
                          </div>
                        ) : (
                          <span className={`font-semibold ${isSelf ? 'text-emerald-600' : 'text-slate-500'}`}>
                            {position}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Participant Credentials */}
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={user.avatarUrl}
                          alt={user.name}
                          className="w-9 h-9 rounded-full border border-slate-200 shrink-0 pointer-events-none"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className={`font-bold ${isSelf ? 'text-emerald-700' : 'text-slate-800'}`}>
                              {user.name} {user.lastName}
                            </span>
                            {isSelf && (
                              <span className="inline-flex items-center gap-0.5 px-2 py-0.2 rounded-full bg-emerald-500/15 text-emerald-600 text-[9px] font-mono font-extrabold uppercase animate-pulse">
                                <Star className="w-2.5 h-2.5 fill-emerald-500 shrink-0" /> Tú
                              </span>
                            )}
                          </div>
                          <span className="block text-[11px] text-slate-400 font-mono mt-0.5 truncate max-w-[150px] md:max-w-none">
                            {user.email}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Predictions tally */}
                    <td className="px-6 py-4 text-center font-mono text-slate-500">
                      {user.matchesPredictedCount}
                    </td>

                    {/* Correct predictions tally */}
                    <td className="px-6 py-4 text-center font-mono font-semibold text-emerald-600 bg-emerald-500/[0.01]">
                      {user.correctScoresCount}
                    </td>

                    {/* Daily bonuses count */}
                    <td className="px-6 py-4 text-center font-mono text-indigo-600">
                      {user.bonusPoints > 0 ? (
                        <span className="px-2 py-0.5 bg-indigo-50 border border-indigo-100 rounded-md text-xs font-bold">
                          +{user.bonusPoints} pts
                        </span>
                      ) : (
                        <span className="text-slate-350">-</span>
                      )}
                    </td>

                    {/* Total Accumulative Score */}
                    <td className="px-6 py-4 text-right">
                      <span className="font-display font-black text-base text-slate-900">
                        {user.points} <span className="text-[10px] font-mono text-slate-400 font-normal">pts</span>
                      </span>
                    </td>

                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Inferior footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 bg-white p-4 rounded-2xl border border-slate-205 shadow-xs">
        <div className="text-xs text-slate-500 font-sans">
          Mostrando <span className="text-slate-800 font-semibold">{startIndex + 1}</span> a{' '}
          <span className="text-slate-800 font-semibold">
            {Math.min(startIndex + itemsPerPage, filteredUsers.length)}
          </span>{' '}
          de <span className="text-slate-800 font-semibold">{filteredUsers.length}</span> participantes
        </div>

        <div className="flex items-center space-x-1">
          {/* Previous Button */}
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            id="prev-page-btn"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Numeric indicators */}
          {Array.from({ length: totalPages }).map((_, idx) => {
            const pageNum = idx + 1;
            return (
              <button
                key={pageNum}
                onClick={() => handlePageChange(pageNum)}
                className={`w-8.5 h-8.5 rounded-lg text-xs font-bold font-mono transition-all ${
                  currentPage === pageNum
                    ? 'bg-emerald-500 text-white font-black scale-105'
                    : 'bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                {pageNum}
              </button>
            );
          })}

          {/* Next Button */}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            id="next-page-btn"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
