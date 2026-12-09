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
    <div className="relative min-h-screen w-full bg-[#F5F5F5] flex flex-col justify-between overflow-hidden">
      {/* Subtle atmospheric teal tint at top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-[#DDF1EC]/80 blur-3xl"
      />

      {/* Clean non-overlapping top header */}
      <header className="relative z-10 w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 sm:pt-7 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <BpsLogoBadge className="h-8 sm:h-9 w-auto shrink-0" />
          <div className="flex flex-col leading-tight">
            <span className="font-display font-bold text-[15px] text-[#1C1C1C] tracking-[-0.02em]">
              SMOFBAR
            </span>
            <span className="text-[11px] font-medium text-[#9B9B9B] hidden sm:inline">
              BPS Kabupaten Bangka Barat
            </span>
          </div>
        </div>
        <span className="chip">Portal Internal 1903</span>
      </header>

      {/* Centered Login Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-[440px] rounded-[32px] bg-white p-7 sm:p-9 shadow-[0_20px_50px_-12px_rgba(20,20,20,0.10),0_2px_8px_rgba(20,20,20,0.04)] ring-4 ring-white/80 border border-[#E6E6E6]/80">
          <div className="flex justify-center mb-5">
            <div className="size-14 rounded-2xl bg-[#DDF1EC] flex items-center justify-center text-[#0F9D8A] shadow-xs">
              <LogIn className="size-6 stroke-[1.75]" aria-hidden="true" />
            </div>
          </div>

          <div className="text-center space-y-1.5 mb-7">
            <h1 className="font-display font-bold text-[26px] sm:text-[28px] text-[#1C1C1C] tracking-[-0.03em] leading-tight">
              Masuk ke SMOFBAR
            </h1>
            <p className="text-[14px] leading-relaxed text-[#3D3D3D] max-w-[330px] mx-auto">
              Gunakan NIP atau email dinas BPS Kabupaten Bangka Barat untuk mengakses ruang kerja tim.
            </p>
          </div>

          {error && (
            <div className="mb-5">
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="portal-login-id"
                className="block text-[13px] font-semibold text-[#1C1C1C]"
              >
                NIP atau Email Dinas
              </label>
              <div className="relative">
                <Mail
                  aria-hidden="true"
                  className="size-[18px] text-[#9B9B9B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  id="portal-login-id"
                  type="text"
                  required
                  autoComplete="username"
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  placeholder="NIP atau nama@bps.go.id"
                  className="w-full h-12 rounded-2xl bg-[#F5F5F5] pl-11 pr-4 text-[14px] text-[#1C1C1C] placeholder:text-[#9B9B9B] border border-[#E6E6E6] focus:border-[#0F9D8A] focus:ring-4 focus:ring-[#DDF1EC] focus:bg-white focus:outline-none transition"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="portal-login-password"
                className="block text-[13px] font-semibold text-[#1C1C1C]"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <Lock
                  aria-hidden="true"
                  className="size-[18px] text-[#9B9B9B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  id="portal-login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full h-12 rounded-2xl bg-[#F5F5F5] pl-11 pr-12 text-[14px] text-[#1C1C1C] placeholder:text-[#9B9B9B] border border-[#E6E6E6] focus:border-[#0F9D8A] focus:ring-4 focus:ring-[#DDF1EC] focus:bg-white focus:outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 size-8 rounded-xl text-[#9B9B9B] hover:text-[#1C1C1C] hover:bg-[#E6E6E6]/60 flex items-center justify-center cursor-pointer transition-colors"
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
              className="w-full h-12 mt-2 rounded-2xl bg-[#0F9D8A] hover:bg-[#0d8877] active:translate-y-px disabled:opacity-60 text-white font-semibold text-[14px] shadow-[0_8px_20px_-6px_rgba(15,157,138,0.5),inset_0_-2px_0_rgba(0,0,0,0.1)] inline-flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <span>{submitting ? 'Memverifikasi...' : 'Masuk ke Portal'}</span>
              <ArrowRightIcon aria-hidden="true" className="size-4 stroke-[2]" />
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#E6E6E6] text-center">
            <p className="text-[12px] text-[#9B9B9B] leading-relaxed">
              Hak akses Anggota Tim, Ketua Tim, dan Admin Super otomatis menyesuaikan akun dinas Anda.
            </p>
          </div>
        </div>
      </main>

      {/* Clean footer */}
      <footer className="relative z-10 py-5 text-center text-[12px] text-[#9B9B9B]">
        BPS Kabupaten Bangka Barat · Smart Office (SMOFBAR)
      </footer>
    </div>
  );
}
