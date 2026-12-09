import React, { useState } from 'react';
import {
  ArrowRightEndOnRectangleIcon as LogIn,
  ArrowRightIcon,
  EnvelopeIcon as Mail,
  EyeIcon as Eye,
  EyeSlashIcon as EyeOff,
  LockClosedIcon as Lock,
} from '@heroicons/react/24/outline';
import { BpsLogoBadge } from '../../components/common/VisualAssets';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { useAuth } from '../../context/AuthContext';
import { extractErrorMessage } from '../../lib/api';

export function LoginPage() {
  const { login } = useAuth();
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(loginId.trim(), password);
    } catch (err) {
      setError(extractErrorMessage(err, 'NIP/Email atau kata sandi salah.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#EBEBEB] p-3 sm:p-6 flex items-center justify-center">
      <div className="relative w-full max-w-[1200px] min-h-[calc(100vh-48px)] rounded-[28px] sm:rounded-[40px] border-[4px] sm:border-[6px] border-white bg-[#F5F5F5] shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] flex flex-col items-center justify-center p-5 sm:p-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[14%] w-px bg-[#E6E6E6] hidden lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-[14%] w-px bg-[#E6E6E6] hidden lg:block"
        />

        <div className="absolute top-6 left-6 sm:top-8 sm:left-8 z-20 flex items-center gap-2.5">
          <BpsLogoBadge className="h-8 w-auto shrink-0" />
          <span className="font-display font-bold text-[16px] text-[#1C1C1C]">
            SMOFBAR
          </span>
        </div>

        <main className="relative z-10 w-full max-w-[420px] rounded-[28px] bg-white p-7 sm:p-8 shadow-[0_12px_32px_-8px_rgba(20,20,20,0.10),0_2px_6px_rgba(20,20,20,0.04)] ring-1 ring-black/5">
          <div className="flex justify-center mb-5">
            <div className="size-12 rounded-2xl bg-[#DDF1EC] flex items-center justify-center text-[#0F9D8A]">
              <LogIn className="size-6" aria-hidden="true" />
            </div>
          </div>

          <div className="text-center space-y-1.5 mb-6">
            <p className="label-kartu">Portal internal BPS 1903</p>
            <h1 className="font-display font-bold text-[26px] text-[#1C1C1C] leading-tight">
              Masuk dengan NIP / Email
            </h1>
            <p className="text-[14px] leading-relaxed text-[#3D3D3D] max-w-[320px] mx-auto">
              Portal Smart Office BPS Kabupaten Bangka Barat untuk seluruh tim kerja.
            </p>
          </div>

          {error && (
            <div className="mb-4">
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="portal-login-id"
                className="block text-[13px] font-medium text-[#3D3D3D]"
              >
                NIP atau Email Dinas
              </label>
              <div className="relative">
                <Mail
                  aria-hidden="true"
                  className="size-4 text-[#9B9B9B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  id="portal-login-id"
                  type="text"
                  required
                  autoComplete="username"
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  placeholder="NIP atau nama@bps.go.id"
                  className="w-full h-11 rounded-xl bg-[#F5F5F5] pl-10 pr-4 text-[14px] text-[#1C1C1C] placeholder:text-[#9B9B9B] ring-1 ring-[#E6E6E6] focus:ring-2 focus:ring-[#0F9D8A] focus:bg-white focus:outline-none transition"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="portal-login-password"
                className="block text-[13px] font-medium text-[#3D3D3D]"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <Lock
                  aria-hidden="true"
                  className="size-4 text-[#9B9B9B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  id="portal-login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full h-11 rounded-xl bg-[#F5F5F5] pl-10 pr-11 text-[14px] text-[#1C1C1C] placeholder:text-[#9B9B9B] ring-1 ring-[#E6E6E6] focus:ring-2 focus:ring-[#0F9D8A] focus:bg-white focus:outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 size-8 rounded-lg text-[#9B9B9B] hover:text-[#1C1C1C] hover:bg-[#F0F0F0] flex items-center justify-center cursor-pointer transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="size-4" aria-hidden="true" />
                  ) : (
                    <Eye className="size-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-brand w-full h-11 mt-2 disabled:opacity-60"
            >
              <span>{submitting ? 'Memverifikasi...' : 'Masuk ke Portal'}</span>
              <ArrowRightIcon aria-hidden="true" className="size-4" />
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#E6E6E6] text-center">
            <p className="text-[12px] text-[#9B9B9B] leading-relaxed">
              Hak akses Anggota Tim, Ketua Tim, dan Admin Super otomatis menyesuaikan akun dinas Anda.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
