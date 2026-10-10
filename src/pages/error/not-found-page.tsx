import React from 'react';
import { Link } from 'react-router';
import { LayoutDashboard, ArrowLeft, Home } from 'lucide-react';
import { cn } from '../../shared/utils/cn';

export default function NotFoundPage() {
  return (
    <main className="min-h-[100dvh] flex flex-col justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-teal/5 rounded-full blur-[100px] -z-10 pointer-events-none" aria-hidden="true" />
      
      <div className="w-full max-w-lg mx-auto text-center">
        <Link to="/" className="inline-flex items-center gap-2 text-xl font-bold text-primary mb-12 hover:opacity-80 transition-opacity">
          <LayoutDashboard className="w-6 h-6 text-brand-teal" />
          ProjectHub
        </Link>
        
        <p className="text-brand-teal font-semibold tracking-wide uppercase text-sm mb-2">Error 404</p>
        <h1 className="text-4xl sm:text-5xl font-bold text-primary tracking-tight mb-4">
          Halaman tidak ditemukan
        </h1>
        <p className="text-lg text-secondary mb-10 max-w-md mx-auto leading-relaxed">
          Maaf, kami tidak dapat menemukan halaman yang Anda cari. Halaman ini mungkin telah dipindahkan, diganti nama, atau dihapus sementara.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <Link to="/" className="w-full sm:w-auto">
            <button className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium text-white bg-brand-teal hover:bg-brand-teal-hover transition-all focus:outline-none focus:ring-2 focus:ring-brand-teal focus:ring-offset-2 shadow-sm cursor-pointer">
              <Home className="w-4 h-4" />
              Kembali ke Beranda
            </button>
          </Link>
          <button
            onClick={() => window.history.back()}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium text-primary bg-white hover:bg-slate-50 border border-border-subtle transition-all focus:outline-none focus:ring-2 focus:ring-brand-teal/50 shadow-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Halaman Sebelumnya
          </button>
        </div>
      </div>
    </main>
  );
}
