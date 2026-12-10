import React, { useState } from 'react';
import {
  ArrowRightStartOnRectangleIcon as LogOut,
  KeyIcon as KeyRound,
} from '@heroicons/react/24/outline';
import { BpsLogoBadge } from '../../components/common/VisualAssets';
import { useAuth } from '../../context/AuthContext';
import { extractErrorMessage } from '../../lib/api';

export function ChangePasswordPage() {
  const { user, changePassword, logout } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await changePassword(currentPassword, password, confirmation);
    } catch (err) {
      setError(extractErrorMessage(err, 'Gagal mengganti kata sandi.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#F5F5F5] flex flex-col justify-between overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-[#DDF1EC]/80 blur-3xl"
      />

      <header className="relative z-10 w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 sm:pt-7 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <BpsLogoBadge className="h-8 sm:h-9 w-auto shrink-0" />
          <span className="font-display font-bold text-[15px] text-[#1C1C1C]">SMOFBAR</span>
        </div>
        <button
          type="button"
          onClick={logout}
          className="btn-white rounded-full px-4 min-h-9 text-[12.5px]"
        >
          <LogOut aria-hidden="true" className="size-3.5" />
          <span>Keluar</span>
        </button>
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-[460px] rounded-[32px] bg-white p-7 sm:p-9 shadow-[0_20px_50px_-12px_rgba(20,20,20,0.10),0_2px_8px_rgba(20,20,20,0.04)] ring-4 ring-white/80 border border-[#E6E6E6]/80 flex flex-col gap-5">
          <div>
            <span className="chip">Keamanan Akun Wajib</span>
            <h1 className="font-display font-bold text-[25px] text-[#1C1C1C] mt-3 leading-tight">
              Ganti Kata Sandi Baru
            </h1>
            <p className="text-[14px] text-[#3D3D3D] leading-relaxed mt-2">
              Halo <span className="font-semibold text-[#1C1C1C]">{user?.name}</span>, demi keamanan
              akun Anda wajib mengganti kata sandi sementara sebelum mengakses portal. Minimal 10
              karakter kombinasi huruf dan angka.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="bg-[#FDE8E8] ring-1 ring-[#E5484D]/20 text-[#E5484D] rounded-2xl px-4 py-3 text-[13px] font-medium"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="cur-pwd" className="text-[13px] font-semibold text-[#1C1C1C]">
                Kata Sandi Saat Ini
              </label>
              <input
                id="cur-pwd"
                type="password"
                autoComplete="current-password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full h-12 rounded-2xl bg-[#F5F5F5] px-4 text-[14px] text-[#1C1C1C] border border-[#E6E6E6] focus-visible:border-[#0A6E61] focus-visible:ring-4 focus-visible:ring-[#DDF1EC] focus-visible:bg-white focus-visible:outline-none transition"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="new-pwd" className="text-[13px] font-semibold text-[#1C1C1C]">
                Kata Sandi Baru (min. 10 karakter, huruf &amp; angka)
              </label>
              <input
                id="new-pwd"
                type="password"
                autoComplete="new-password"
                required
                minLength={10}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-12 rounded-2xl bg-[#F5F5F5] px-4 text-[14px] text-[#1C1C1C] border border-[#E6E6E6] focus-visible:border-[#0A6E61] focus-visible:ring-4 focus-visible:ring-[#DDF1EC] focus-visible:bg-white focus-visible:outline-none transition"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="conf-pwd" className="text-[13px] font-semibold text-[#1C1C1C]">
                Konfirmasi Kata Sandi Baru
              </label>
              <input
                id="conf-pwd"
                type="password"
                autoComplete="new-password"
                required
                minLength={10}
                value={confirmation}
                onChange={(e) => setConfirmation(e.target.value)}
                className="w-full h-12 rounded-2xl bg-[#F5F5F5] px-4 text-[14px] text-[#1C1C1C] border border-[#E6E6E6] focus-visible:border-[#0A6E61] focus-visible:ring-4 focus-visible:ring-[#DDF1EC] focus-visible:bg-white focus-visible:outline-none transition"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-12 mt-2 rounded-2xl bg-gradient-to-b from-[#0d8274] via-[#0b7366] to-[#085e53] hover:brightness-105 active:translate-y-px disabled:opacity-60 text-white font-semibold text-[14px] ring-1 ring-white/30 shadow-[0_8px_20px_-6px_rgba(8,94,83,0.42),0_2px_4px_rgba(8,94,83,0.16),inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-3px_0_rgba(5,48,42,0.28)] inline-flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <KeyRound aria-hidden="true" className="size-4" />
              <span>{submitting ? 'Menyimpan...' : 'Simpan Kata Sandi Baru'}</span>
            </button>
          </form>
        </div>
      </main>

      <footer className="relative z-10 py-5 text-center text-[12px] text-[#9B9B9B]">
        BPS Kabupaten Bangka Barat · Smart Office (SMOFBAR)
      </footer>
    </div>
  );
}
