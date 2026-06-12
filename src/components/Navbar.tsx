/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Trophy, Award, Bell, LogOut, Settings, User, Sliders, Calendar } from 'lucide-react';
import { User as UserType, RealtimeNotification } from '../types';
export const API_URL = import.meta.env.VITE_API_URL || 'https://apiquiniela.creditivoo.com/api';

interface NavbarProps {
  currentUser: UserType;
  isViewAdmin?: boolean;
  onSwitchView?: () => void;
  notifications: RealtimeNotification[];
  onLogout: () => void;
}

export default function Navbar({
  currentUser,
  isViewAdmin = false,
  onSwitchView,
  notifications,
  onLogout
}: NavbarProps) {

  const [showNotifications, setShowNotifications] = useState(false);
  const [point, setPoint] = useState('');
  const [ranking, setRanking] = useState('');
  
  const getHeaders = () => {
    const token = localStorage.getItem('qm_token'); // For Laravel Sanctum or JWT
    return {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
  };

    const getPredictions = async (userId?: number) => {
      const url =`${API_URL}/points`
      const res = await fetch(url, { headers: getHeaders() });
      if (!res.ok) throw new Error('Failed to fetch predictions');
      let data:any = await res.json();
      console.log(data)
      setRanking(data.ranking_position)
      setPoint(data.total_points)
    }

 useEffect(() => {
  getPredictions();

 },[])

 return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo brand */}
          <div className="flex items-center space-x-3 pointer-events-auto">
            <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center shadow-xs">
             <img src="assets/balon.png" />
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-black text-sm tracking-wider text-slate-900">
                Quiniela<span className="text-emerald-500">Mundial Ivoo</span>
              </span>
              <span className="block text-[8px] uppercase tracking-widest text-slate-400 font-mono"></span>
            </div>
          </div>

          {/* Center Tabs navigation */}
          {currentUser.isAdmin ? (
            <div className="flex space-x-1 bg-slate-100 p-1 rounded-xl border border-slate-250">
              <button
                onClick={isViewAdmin && onSwitchView ? onSwitchView : undefined}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold font-display tracking-wide transition-all flex items-center gap-1.5 ${
                  !isViewAdmin
                    ? 'bg-white text-slate-900 shadow-xs border border-slate-200/40 cursor-default'
                    : 'text-slate-500 hover:text-slate-900 cursor-pointer'
                }`}
                disabled={!isViewAdmin}
              >
                <Calendar className={`w-3.5 h-3.5 ${!isViewAdmin ? 'text-emerald-600' : ''}`} />
                Usuario
              </button>
              <button
                onClick={!isViewAdmin && onSwitchView ? onSwitchView : undefined}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold font-display tracking-wide transition-all flex items-center gap-1.5 ${
                  isViewAdmin
                    ? 'bg-emerald-500 text-white shadow-xs cursor-default'
                    : 'text-slate-550 hover:text-slate-900 font-extrabold cursor-pointer'
                }`}
                disabled={isViewAdmin}
              >
                <Sliders className="w-3.5 h-3.5" />
                Admin
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 font-mono font-bold bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
              <Calendar className="w-4 h-4 text-emerald-500" />
              <span>Sección única de Pronósticos y Resultados</span>
            </div>
          )}

          {/* User information panel & Alerts / Logout */}
          <div className="flex items-center space-x-3">
            
            {/* Quick stats component */}
            <div className="hidden md:flex items-center space-x-4 px-3.5 py-1.5 bg-slate-50 rounded-xl border border-slate-150">
              <div className="text-center">
                <span className="block text-[8px] uppercase tracking-wider text-slate-450 font-mono">PUNTOS</span>
                <span className="font-display font-black text-sm text-emerald-600">{point  || '-'}</span>
              </div>
              <div className="w-px h-6 bg-slate-200" />
              <div className="text-center">
                <span className="block text-[8px] uppercase tracking-wider text-slate-450 font-mono">PUESTO</span>
                <span className="font-display font-black text-sm text-blue-600">#{ranking || '-'}</span>
              </div>
            </div>

            {/* Notifications Alert Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 text-slate-500 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 relative transition-transform active:scale-95"
              >
                <Bell className="w-4 h-4" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center text-[9px] font-bold text-white animate-bounce">
                    {notifications.length}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-250 rounded-2xl shadow-xl z-50 overflow-hidden divide-y divide-slate-100 text-slate-950">
                  <div className="p-3 bg-slate-50 flex justify-between items-center">
                    <span className="text-xs font-bold font-display text-slate-900">Notificaciones</span>
                    <span className="text-[10px] font-mono text-emerald-600 font-bold">{notifications.length} eventos</span>
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-slate-100">
                    {notifications.length === 0 ? (
                      <p className="p-4 text-center text-xs text-slate-400 font-sans">No hay notificaciones recientes.</p>
                    ) : (
                      notifications.map(notif => {
                        return (
                          <div key={notif.id} className="p-3 hover:bg-slate-50 transition-all">
                            <div className="flex gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0 animate-ping" />
                              <div>
                                <p className="text-xs text-slate-700 font-sans leading-normal">{notif.text}</p>
                                <span className="text-[9px] font-mono text-slate-400 block mt-1">
                                  {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                  <div className="p-2.5 bg-slate-50 text-center">
                    <button 
                      onClick={() => setShowNotifications(false)}
                      className="text-[10px] text-slate-500 hover:text-slate-900 font-semibold flex items-center justify-center w-full"
                    >
                      Cerrar panel
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Profile badge with popup logout details */}
            <div className="flex items-center space-x-2 pl-1 border-l border-slate-200">
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="w-8 h-8 rounded-full border border-slate-200 pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div className="hidden lg:block text-left">
                <p className="text-xs font-bold text-slate-900 leading-none">
                  {currentUser.name}
                </p>
                <p className="text-[9px] text-slate-405 font-mono mt-0.5 max-w-[90px] truncate">
                  {currentUser.email}
                </p>
              </div>

              <button
                onClick={onLogout}
                className="p-2 text-slate-400 hover:text-rose-500 rounded-xl hover:bg-rose-500/5 transition-colors"
                title="Cerrar sesión"
                id="main-logout-btn"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </nav>
  );
}
