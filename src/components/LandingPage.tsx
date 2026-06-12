/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Trophy, Shield, Play, HelpCircle, ArrowRight, Award, Flame, UserCheck, Sparkles, Check, Star } from 'lucide-react';
import { User, Match } from '../types';

interface LandingPageProps {
  topUsers: User[];
  onStart: () => void;
  onGoToLogin: () => void;
  onGoToRegister: () => void;
}

export default function LandingPage({ topUsers, onStart, onGoToLogin, onGoToRegister }: LandingPageProps) {
  // Take top 5 for the preview card
  const previewUsers = topUsers.slice(0, 5);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 selection:bg-emerald-500 selection:text-white">
      
      {/* Dynamic Grid Background Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Modern Radial Gradient Glows */}
      <div className="absolute top-0 right-1/4 w-[35rem] h-[35rem] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[20rem] h-[20rem] bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Top Header */}
      <header className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between border-b border-slate-200 bg-white/80 backdrop-blur-md rounded-b-2xl shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center shadow-xs">
            <img src="assets/balon.png" />
          </div>
          <div>
            <span className="font-display font-black text-sm tracking-wider text-slate-900 block">
              Quiniela<span className="text-emerald-500">Mundial Ivoo</span>
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onGoToLogin}
            className="px-4 py-2 text-sm font-bold text-slate-605 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all"
            id="landing-signin-btn"
          >
            Iniciar Sesión
          </button>
          <button
            onClick={onGoToRegister}
            className="px-4 py-2 text-sm font-bold bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl transition-all shadow-xs"
            id="landing-register-btn"
          >
            Registrarme
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 md:pt-24 md:pb-32 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold uppercase tracking-widest mb-6 shadow-xs">
          <Flame className="w-4 h-4 text-orange-500 animate-pulse" /> La Quiniela Oficial de Ivoo para Fanáticos del Fútbol
        </div>

        <h1 className="max-w-4xl mx-auto font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-none text-slate-900">
          Predice, compite y demuestra{' '}
          <span className="text-emerald-605 block sm:inline">
            quién sabe más de fútbol
          </span>
        </h1>
        
        <p className="max-w-2xl mx-auto mt-6 text-base sm:text-lg md:text-xl text-slate-650 leading-relaxed font-sans">
          Coloca tus marcadores antes de cada partido, suma puntos por tus aciertos y escala en el ranking durante todo el Mundial.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onStart}
            className="group px-8 py-4 font-display font-bold text-base bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
            id="hero-cta-quiniela"
          >
            Entrar a la quiniela <Play className="w-4 h-4 text-white fill-current group-hover:translate-x-1 transition-transform" />
          </button>
          
          <a
            href="#reglas-seccion"
            className="px-8 py-4 font-display font-bold text-base bg-white hover:bg-slate-50 text-slate-800 rounded-2xl transition-all border border-slate-200 shadow-xs flex items-center justify-center gap-2"
            id="hero-cta-rules"
          >
            Ver reglas <HelpCircle className="w-4 h-4 text-slate-400" />
          </a>
        </div>
      </section>

      {/* HOW IT WORKS SECTION (Como Funciona) */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-200">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl text-slate-900">¿Cómo funciona?</h2>
          <p className="mt-3 text-slate-500 font-sans">Sigue estos tres sencillos pasos para iniciar tu carrera hacia la cima del podio.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          
          {/* Paso 1 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 relative group hover:border-emerald-500/40 transition-all duration-300 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 font-display font-extrabold text-xl mb-6 border border-emerald-250">
              1
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900 mb-2">Regístrate</h3>
            <p className="text-slate-500 text-sm font-sans leading-relaxed">
              Crea tu perfil gratis de forma manual e inmediata para activar tu participación.
            </p>
          </div>

          {/* Paso 2 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 relative group hover:border-emerald-500/40 transition-all duration-300 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 font-display font-extrabold text-xl mb-6 border border-emerald-250">
              2
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900 mb-2">Predice los marcadores</h3>
            <p className="text-slate-500 text-sm font-sans leading-relaxed">
              Ingresa tus goles previstos para el equipo local y visitante. Asegúrate de guardar antes de que el partido inicie para evitar el bloqueo.
            </p>
          </div>

          {/* Paso 3 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 relative group hover:border-emerald-500/40 transition-all duration-300 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 font-display font-extrabold text-xl mb-6 border border-emerald-250">
              3
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900 mb-2">Suma puntos y escala</h3>
            <p className="text-slate-500 text-sm font-sans leading-relaxed">
              Consigue puntos por acertar marcadores exactos. 
            </p>
          </div>

        </div>
      </section>

      {/* RULES & PREVIEW INDEX GRID */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-200" id="reglas-seccion">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Rules Column */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-display font-extrabold text-3xl text-slate-900">Reglas oficiales de puntuación</h2>
              <p className="text-slate-500 font-sans mt-2">La competencia es justa y transparente. Repasa las reglas clave para planificar tu estrategia:</p>
            </div>

            <div className="space-y-4">
              
              {/* Regla 1 */}
              <div className="flex gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
                <div className="shrink-0 w-8 h-8 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-700 text-xs font-mono font-bold">
                  R1
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800">Marcador a favor Recibe +2 Puntos</h4>
                  <p className="text-xs text-slate-500 mt-1 font-sans">
                    Se otorgan si aciertas el resultado del partido (ganador o empate), pero no el marcador exacto. Por ejemplo, si predices 2-0 y el partido termina 3-1, sumas 2 puntos por acertar al ganador.
                  </p>
                </div>
              </div>

              {/* Regla 2 */}
              <div className="flex gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
                <div className="shrink-0 w-8 h-8 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-700 text-xs font-mono font-bold">
                  R2
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800">Marcador exacto Recibe +4 Puntos</h4>
                  <p className="text-xs text-slate-500 mt-1 font-sans">
                    Debes predecir el resultado final exacto del partido. Si el marcador oficial es 2-1, tu predicción debe ser exactamente 2-1 para llevarte los 4 puntos.
                  </p>
                </div>
              </div>

              {/* Regla 3 */}
              <div className="flex gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
                <div className="shrink-0 w-8 h-8 rounded-full bg-rose-100 border border-rose-200 flex items-center justify-center text-rose-700 text-xs font-mono font-bold">
                  R3
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800">Sin Acierto = 0 Puntos</h4>
                  <p className="text-xs text-slate-500 mt-1 font-sans">
                    No hay penalizaciones por predicciones erróneas. Simplemente sumas 0 puntos por ese partido. ¡La resiliencia te llevará a la victoria!
                  </p>
                </div>
              </div>

              {/* Regla 4 */}
              <div className="flex gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
                <div className="shrink-0 w-8 h-8 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-700 text-xs font-mono font-bold">
                  R4
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800">Puntos Acumulativos</h4>
                  <p className="text-xs text-slate-500 mt-1 font-sans">
                    Todos los puntos obtenidos a lo largo de la fase de grupos y eliminatorias son acumulables en la clasificación mundial.
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Mini Ranking Top 5 Preview Column */}
          <div className="lg:col-span-5">
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm relative text-slate-900">
              <div className="absolute -top-3 -right-3 w-40 h-40 bg-emerald-500/5 rounded-full blur-xl pointer-events-none" />

              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-display font-extrabold text-lg text-slate-900">Tabla de clasificación</h3>
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-200 shadow-xs">
                  Top 5 Líderes
                </span>
              </div>

              <div className="space-y-3">
                {previewUsers.map((user, idx) => {
                  const placeColors = [
                    'bg-amber-400 text-slate-900', // Gold
                    'bg-slate-300 text-slate-900', // Silver
                    'bg-amber-600 text-white',  // Bronze
                  ];
                  return (
                    <div 
                      key={user.id} 
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                        idx === 0 
                          ? 'bg-emerald-50 border-emerald-250' 
                          : 'bg-slate-50/50 border-slate-200/60 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {/* Position Indicator */}
                        {idx < 3 ? (
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${placeColors[idx]}`}>
                            {idx + 1}
                          </span>
                        ) : (
                          <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold text-slate-400 bg-slate-100">
                            {idx + 1}
                          </span>
                        )}

                        <img 
                          src={user.avatarUrl} 
                          alt={user.name} 
                          className="w-8 h-8 rounded-full border border-slate-200 pointer-events-none"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <p className="text-sm font-bold text-slate-800 leading-none">
                            {user.name} {user.lastName}
                          </p>
                          <p className="text-[10px] text-slate-405 font-mono mt-0.5">{user.correctScoresCount} aciertos</p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="font-display font-bold text-sm text-slate-900">{user.points} pts</span>
                        {user.bonusPoints > 0 && (
                          <span className="block text-[8px] font-mono text-indigo-705 font-semibold bg-indigo-50 border border-indigo-100 px-1 py-0.2 rounded mt-0.5">
                            +{user.bonusPoints} Bono
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6">
                <button
                  onClick={onStart}
                  className="w-full py-3 px-4 font-display font-bold text-sm bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  Regístrate para competir <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 py-12 relative text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center">
              <Trophy className="w-4 h-4 text-emerald-500" />
            </div>
            <div>
              <span className="font-display font-extrabold tracking-wider text-slate-800 block text-xs">
                Quiniela<span className="text-emerald-500">Mundial Ivoo</span>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-slate-550 text-sm">
            <a href="#reglas-seccion" className="hover:text-[#10b981] font-semibold transition-colors">Reglas del juego</a>
            <span className="text-slate-200">|</span>
            <button onClick={onStart} className="hover:text-[#10b981] font-semibold transition-colors cursor-pointer">Participar ahora</button>
            <span className="text-slate-200">|</span>
            <button onClick={onGoToLogin} className="hover:text-[#10b981] font-semibold transition-colors cursor-pointer">Acceso de usuarios</button>
          </div>

          <p className="font-sans text-right text-slate-400">
            &copy; {new Date().getFullYear()} Quiniela Mundial Ivoo S.A. Todos los derechos reservados.
          </p>
        </div>
      </footer>

    </div>
  );
}
