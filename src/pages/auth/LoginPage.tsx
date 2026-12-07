import React, { useState } from 'react';
import {
  ArrowRightEndOnRectangleIcon as LogIn,
  EnvelopeIcon as Mail,
  EyeIcon as Eye,
  EyeSlashIcon as EyeOff,
  LockClosedIcon as Lock,
} from '@heroicons/react/24/outline';
import { BpsLogoBadge } from '../../components/common/VisualAssets';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { ArrowButton } from '../../components/ui/ArrowButton';
import { OrbitOrnament } from '../../components/ui/OrbitOrnament';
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
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-4 sm:p-6 bg-[#F6F3EE]">
      <div className="absolute top-5 left-5 sm:top-7 sm:left-8 z-20 flex items-center gap-2.5">
        <BpsLogoBadge className="h-[36px] w-auto shrink-0" />
        <span className="font-display font-semibold text-[16px] text-[#141414]">
          SMOFBAR
        </span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[440px] sm:size-[540px] rounded-full bg-[#D4F53C]/45 blur-3xl"
      />
      <OrbitOrnament className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] text-[#141414]/12" />

      <main className="relative z-10 w-full max-w-md rounded-[var(--radius-xl)] border border-[#E4E1DA] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04)] px-6 py-8 sm:px-8 sm:py-10">
        <div className="flex justify-center mb-5">
          <div className="size-14 rounded-full bg-[#EBFA9C] border border-[#E4E1DA] flex items-center justify-center text-[#141414]">
            <LogIn className="size-6" aria-hidden="true" />
          </div>
        </div>

        <div className="text-center space-y-1.5 mb-6">
          <p className="eyebrow">PORTAL INTERNAL BPS 1903</p>
          <h1 className="font-display font-medium text-[26px] sm:text-[28px] text-[#141414]">
            Masuk dengan NIP / Email
          </h1>
          <p className="font-jakarta text-[13.5px] leading-relaxed text-[#6A6A64] max-w-[320px] mx-auto">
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
              className="block font-jakarta text-[12px] font-medium text-[#6A6A64] pl-3"
            >
              NIP atau Email Dinas
            </label>
            <div className="relative">
              <Mail
                aria-hidden="true"
                className="size-4 text-[#6A6A64] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                id="portal-login-id"
                type="text"
                required
                autoComplete="username"
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                placeholder="NIP atau nama@bps.go.id"
                className="w-full h-12 rounded-[var(--radius-pill)] bg-[#F6F3EE] border border-[#CFCBC2] focus:border-[#141414] focus:bg-white pl-11 pr-4 font-jakarta text-[14px] text-[#141414] placeholder:text-[#6A6A64] transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="portal-login-password"
              className="block font-jakarta text-[12px] font-medium text-[#6A6A64] pl-3"
            >
              Kata Sandi
            </label>
            <div className="relative">
              <Lock
                aria-hidden="true"
                className="size-4 text-[#6A6A64] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                id="portal-login-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="w-full h-12 rounded-[var(--radius-pill)] bg-[#F6F3EE] border border-[#CFCBC2] focus:border-[#141414] focus:bg-white pl-11 pr-12 font-jakarta text-[14px] text-[#141414] placeholder:text-[#6A6A64] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 size-9 rounded-full text-[#6A6A64] hover:text-[#141414] hover:bg-[#E4E1DA] flex items-center justify-center cursor-pointer transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="size-4" aria-hidden="true" />
                ) : (
                  <Eye className="size-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div className="pt-2">
            <ArrowButton type="submit" variant="solid" fullWidth disabled={submitting}>
              {submitting ? 'Memverifikasi...' : 'Masuk ke Portal'}
            </ArrowButton>
          </div>
        </form>

        <div className="mt-6 pt-4 border-t border-[#E4E1DA] text-center">
          <p className="font-jakarta text-[11.5px] text-[#6A6A64] leading-relaxed">
            Hak akses Anggota Tim, Ketua Tim, dan Admin Super otomatis menyesuaikan akun dinas Anda.
          </p>
        </div>
      </main>
    </div>
  );
}
