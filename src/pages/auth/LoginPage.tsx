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
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-4 sm:p-6 bg-gradient-to-b from-[#aecdcb] via-[#dceae2] to-[#f5f6ef]">
      {/* Top-left Brand Identity */}
      <div className="absolute top-5 left-5 sm:top-7 sm:left-8 z-20 flex items-center gap-2.5">
        <BpsLogoBadge className="h-[36px] w-auto shrink-0" />
        <span className="font-display font-semibold text-[16px] text-[#2f4550] tracking-[-0.02em]">
          SMOFBAR
        </span>
      </div>

      {/* Concentric Soft Orbital Rings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 900 900"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px] sm:w-[960px] sm:h-[960px] opacity-65"
      >
        <circle cx="450" cy="450" r="260" fill="none" stroke="#ffffff" strokeWidth="1.2" />
        <circle cx="450" cy="450" r="355" fill="none" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.7" />
        <circle cx="450" cy="450" r="440" fill="none" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.4" />
      </svg>

      {/* Centered Elevated Login Card */}
      <main className="relative z-10 w-full max-w-[408px] rounded-[28px] border border-white/90 bg-gradient-to-b from-[#dceae2]/95 via-white/98 to-white shadow-[0_24px_64px_rgba(47,69,80,0.14)] px-6 py-8 sm:px-8 sm:py-9">
        {/* Top Floating Icon Tile */}
        <div className="flex justify-center mb-5">
          <div className="size-14 rounded-[16px] bg-white border border-[#dceae2] shadow-[0_8px_24px_rgba(47,69,80,0.1)] flex items-center justify-center text-[#2f4550]">
            <LogIn className="size-6" aria-hidden="true" />
          </div>
        </div>

        {/* Centered Heading */}
        <div className="text-center space-y-1.5 mb-6">
          <h1 className="font-display font-semibold text-[22px] sm:text-[24px] text-[#2f4550] tracking-[-0.025em]">
            Masuk dengan NIP / Email
          </h1>
          <p className="font-jakarta text-[13.5px] leading-relaxed text-[#4b6b75] max-w-[300px] mx-auto">
            Portal Smart Office BPS Kabupaten Bangka Barat (1903) untuk seluruh tim kerja.
          </p>
        </div>

        {error && (
          <div className="mb-4">
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="space-y-1">
            <label
              htmlFor="portal-login-id"
              className="block font-jakarta text-[12px] font-medium text-[#4b6b75] pl-1"
            >
              NIP atau Email Dinas
            </label>
            <div className="relative">
              <Mail
                aria-hidden="true"
                className="size-4 text-[#7ba3a8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                id="portal-login-id"
                type="text"
                required
                autoComplete="username"
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                placeholder="NIP atau nama@bps.go.id"
                className="w-full h-[46px] rounded-[12px] bg-[#f5f6ef] border border-[#aecdcb] focus:border-[#4b6b75] focus:bg-white pl-10 pr-3.5 font-jakarta text-[13.5px] text-[#2f4550] placeholder:text-[#7ba3a8] transition-colors focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="portal-login-password"
              className="block font-jakarta text-[12px] font-medium text-[#4b6b75] pl-1"
            >
              Kata Sandi
            </label>
            <div className="relative">
              <Lock
                aria-hidden="true"
                className="size-4 text-[#7ba3a8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                id="portal-login-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="w-full h-[46px] rounded-[12px] bg-[#f5f6ef] border border-[#aecdcb] focus:border-[#4b6b75] focus:bg-white pl-10 pr-11 font-jakarta text-[13.5px] text-[#2f4550] placeholder:text-[#7ba3a8] transition-colors focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 size-9 rounded-[9px] text-[#4b6b75] hover:text-[#2f4550] hover:bg-[#dceae2] flex items-center justify-center cursor-pointer transition-colors"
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
            className="w-full h-[46px] mt-2 rounded-[12px] bg-gradient-to-b from-[#4b6b75] to-[#2f4550] hover:from-[#4b6b75] hover:to-[#39535e] disabled:opacity-60 text-[#dceae2] font-jakarta font-medium text-[14px] shadow-[0_6px_16px_rgba(47,69,80,0.24)] transition-all cursor-pointer"
          >
            {submitting ? 'Memverifikasi...' : 'Masuk ke Portal'}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[#dceae2] text-center">
          <p className="font-jakarta text-[11.5px] text-[#4b6b75] leading-relaxed">
            Hak akses Anggota Tim, Ketua Tim, dan Admin Super otomatis menyesuaikan akun dinas Anda.
          </p>
        </div>
      </main>
    </div>
  );
}
