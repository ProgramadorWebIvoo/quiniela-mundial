/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Trophy, Mail, Lock, User, CheckCircle2, ArrowRight, AlertCircle } from 'lucide-react';
import { api } from '../services/api';

interface LoginRegisterProps {
  initialIsRegistering?: boolean;
  onLoginSuccess: (userData: { id?: string; name: string; lastName: string; email: string; is_admin?: boolean, ranking_position?: number }) => void;
  onBackToLanding: () => void;
}

export default function LoginRegister({
  initialIsRegistering = false,
  onLoginSuccess,
  onBackToLanding,
}: LoginRegisterProps) {
  const [isRegistering, setIsRegistering] = useState(initialIsRegistering);
  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Common validations
    if (!email) {
      setError('Por favor ingresa tu correo electrónico.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Formato de correo electrónico no válido.');
      return;
    }

    if (!password) {
      setError('Por favor ingresa una contraseña.');
      return;
    }

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    if (isRegistering) {
      if (!name.trim()) {
        setError('El nombre es obligatorio.');
        return;
      }
      if (!lastName.trim()) {
        setError('El apellido es obligatorio.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Las contraseñas no coinciden.');
        return;
      }

      setIsLoading(true);
      const fullName = `${name.trim()} ${lastName.trim()}`;
      api.register(fullName, email.trim().toLowerCase(), password)
        .then((dbUser) => {
          onLoginSuccess({
            id: dbUser.id.toString(),
            name: name.trim(),
            lastName: lastName.trim(),
            email: dbUser.email,
            is_admin: Boolean(dbUser.is_admin),
            ranking_position: dbUser.ranking_position
          });
        })
        .catch((err) => {
          console.error(err);
          setError('Error al conectar con la base de datos. Verifica el backend.');
        })
        .finally(() => setIsLoading(false));
    } else {
      // Direct Login simulated
      setIsLoading(true);
      api.login(email.trim().toLowerCase(), password)
        .then((response) => {
          localStorage.setItem('qm_token', response.token);
          
          const nameParts = response.user.name.split(' ');
          const firstName = nameParts[0] || '';
          const lastName = nameParts.slice(1).join(' ') || '';

          onLoginSuccess({
            id: response.user.id.toString(),
            name: firstName || 'Usuario',
            lastName: lastName || 'Predicciones',
            email: response.user.email,
            is_admin: Boolean(response.user.is_admin)
          });
        })
        .catch((err) => {
          console.error(err);
          setError('Credenciales inválidas o error de conexión.');
        })
        .finally(() => setIsLoading(false));
    }
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess({
        name: 'Gael',
        lastName: 'Mendoza (Google)',
        email: 'gael.mendoza@gmail.com',
      });
    }, 850);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative selection:bg-emerald-500 selection:text-white">
      
      {/* Background Matrix Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        {/* Brand Header */}
        <div className="flex flex-col items-center animate-fadeIn">
          <button 
            onClick={onBackToLanding}
            className="w-14 h-14 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-xs active:scale-95 transition-transform cursor-pointer"
          >
            <Trophy className="w-7 h-7 text-white" />
          </button>
          <h2 className="mt-4 text-center font-display font-black text-2xl text-slate-900 tracking-tight">
            Quiniela<span className="text-emerald-500">Mundial Ivoo</span>
          </h2>
          <p className="mt-1.5 text-center text-xs text-slate-500 font-sans">
            {isRegistering 
              ? 'Crea tu cuenta gratis hoy mismo para iniciar' 
              : 'Predice marcadores futbolísticos y compite con amigos'}
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4 animate-slideUp">
        <div className="bg-white py-8 px-6 sm:px-10 rounded-3xl border border-slate-200 shadow-xs text-slate-800">
          
          {error && (
            <div className="mb-5 p-4 rounded-xl bg-rose-50 border border-rose-100 flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <p className="text-xs text-rose-700 font-sans leading-normal">{error}</p>
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            {isRegistering && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="first_name" className="block text-[10px] font-extrabold text-slate-500 tracking-wider font-mono uppercase">
                    Nombre
                  </label>
                  <div className="mt-1.5 relative">
                    <input
                      id="first_name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. Martín"
                      className="w-full bg-white border border-slate-200 focus:border-emerald-505 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-300 focus:outline-none transition-all shadow-xs"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="last_name" className="block text-[10px] font-extrabold text-slate-500 tracking-wider font-mono uppercase">
                    Apellido
                  </label>
                  <div className="mt-1.5 relative">
                    <input
                      id="last_name"
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Ej. Gómez"
                      className="w-full bg-white border border-slate-200 focus:border-emerald-505 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-300 focus:outline-none transition-all shadow-xs"
                    />
                  </div>
                </div>
              </div>
            )}

            <div>
              <label htmlFor="email_address" className="block text-[10px] font-extrabold text-slate-500 tracking-wider font-mono uppercase">
                Correo Electrónico
              </label>
              <div className="mt-1.5 relative rounded-md shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-slate-405" />
                </div>
                <input
                  id="email_address"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ejemplo@futbol.com"
                  className="w-full bg-white border border-slate-200 focus:border-emerald-550 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 placeholder-slate-300 focus:outline-none transition-all shadow-xs"
                />
              </div>
            </div>

            <div>
              <label htmlFor="log_password" className="block text-[10px] font-extrabold text-slate-500 tracking-wider font-mono uppercase">
                Contraseña
              </label>
              <div className="mt-1.5 relative rounded-md shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-slate-405" />
                </div>
                <input
                  id="log_password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white border border-slate-200 focus:border-emerald-550 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 placeholder-slate-300 focus:outline-none transition-all shadow-xs"
                />
              </div>
            </div>

            {isRegistering && (
              <div>
                <label htmlFor="confirm_password" className="block text-[10px] font-extrabold text-slate-500 tracking-wider font-mono uppercase">
                  Confirmar Contraseña
                </label>
                <div className="mt-1.5 relative rounded-md shadow-xs">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <CheckCircle2 className="h-4 w-4 text-slate-405" />
                  </div>
                  <input
                    id="confirm_password"
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white border border-slate-200 focus:border-emerald-550 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 placeholder-slate-300 focus:outline-none transition-all shadow-xs"
                  />
                </div>
              </div>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full min-h-12 py-3 px-4 font-display font-bold text-sm bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                id="submit-auth-btn"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    {isRegistering ? 'Crear mi Quiniela' : 'Ingresar'}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Social login divider */}
          {/*<div className="mt-6 relative">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-slate-150" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-white text-slate-450 font-mono font-bold tracking-wider text-[10px]">O TAMBIÉN</span>
            </div>
          </div>

          <div className="mt-5">
            <button
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full py-3 px-4 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-905 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-3 shadow-xs cursor-pointer active:scale-95"
              id="google-sso-btn"
            >
         
              <svg className="h-4.5 w-4.5 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Iniciar sesión con Google
            </button>
          </div> */} 

          <div className="mt-6 text-center text-xs">
            <button
              onClick={() => {
                setError('');
                setIsRegistering(!isRegistering);
              }}
              className="text-slate-500 hover:text-emerald-600 font-sans font-semibold cursor-pointer transition-colors"
              id="toggle-auth-view-btn"
            >
              {isRegistering 
                ? '¿Ya tienes una cuenta? Inicia sesión aquí' 
                : '¿No tienes cuenta? Regístrate de forma manual'}
            </button>
          </div>

        </div>

        {/* Back control */}
        <div className="mt-4 text-center">
          <button
            onClick={onBackToLanding}
            className="text-xs text-slate-500 hover:text-emerald-600 font-sans font-bold inline-flex items-center gap-1 hover:underline cursor-pointer"
            id="back-to-landing-btn"
          >
            ← Volver a la página de inicio
          </button>
        </div>
      </div>

    </div>
  );
}
