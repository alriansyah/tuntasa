import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { LayoutDashboard, ArrowRight, Loader2, Eye, EyeOff } from 'lucide-react';
import { cn } from '../../shared/utils/cn';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // TODO: Implement actual registration based on Tuntasa OpenAPI
    // Example: POST /auth/register
    setTimeout(() => {
      setIsLoading(false);
      navigate('/login'); // Mock redirect to login or check email page
    }, 1000);
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 sm:px-0">
      <div className="mb-8 flex flex-col items-center sm:items-start text-center sm:text-left">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary mb-8 hover:opacity-80 transition-opacity">
          <LayoutDashboard className="w-6 h-6 text-brand-teal" />
          Tuntasa
        </Link>
        <h1 className="text-2xl sm:text-3xl font-semibold text-primary tracking-tight mb-2">Mulai perjalanan Anda</h1>
        <p className="text-secondary text-sm sm:text-base">
          Buat akun Tuntasa gratis dan kelola tim Anda.
        </p>
      </div>

      <div className="bg-white border border-border-subtle rounded-2xl p-5 sm:p-8 shadow-sm">
        
        <button
          type="button"
          onClick={() => { /* TODO: Implement Google OAuth */ }}
          className="w-full flex items-center justify-center gap-3 px-6 py-2.5 rounded-lg font-medium text-primary bg-white hover:bg-slate-50 border border-border-subtle transition-all focus:outline-none focus:ring-2 focus:ring-brand-teal/50 shadow-sm mb-6 cursor-pointer"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Daftar dengan Google
        </button>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-border-subtle"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-slate-400">Atau daftar dengan email</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="name" className="block text-sm font-medium text-primary">
              Nama Lengkap
            </label>
            <input
              id="name"
              type="text"
              required
              placeholder="Budi Santoso"
              className="w-full px-4 py-2.5 rounded-lg border border-border-subtle bg-surface text-primary focus:outline-none focus:ring-2 focus:ring-brand-teal/50 focus:border-brand-teal transition-all placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-sm font-medium text-primary">
              Email Pekerjaan
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="budi@perusahaan.com"
              className="w-full px-4 py-2.5 rounded-lg border border-border-subtle bg-surface text-primary focus:outline-none focus:ring-2 focus:ring-brand-teal/50 focus:border-brand-teal transition-all placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="block text-sm font-medium text-primary">
              Kata Sandi
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="Minimal 8 karakter"
                className="w-full px-4 py-2.5 pr-12 rounded-lg border border-border-subtle bg-surface text-primary focus:outline-none focus:ring-2 focus:ring-brand-teal/50 focus:border-brand-teal transition-all placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-primary transition-colors focus:outline-none cursor-pointer"
                aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={cn(
              "w-full flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-medium text-white bg-brand-teal hover:bg-brand-teal-hover transition-all focus:outline-none focus:ring-2 focus:ring-brand-teal focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed mt-2 cursor-pointer",
            )}
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                Buat Akun <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>

      <p className="mt-8 text-center text-sm text-secondary">
        Sudah memiliki akun?{' '}
        <Link to="/login" className="font-medium text-brand-teal hover:text-brand-teal-hover transition-colors">
          Masuk di sini
        </Link>
      </p>
    </div>
  );
}
