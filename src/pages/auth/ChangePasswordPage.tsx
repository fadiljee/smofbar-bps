import React, { useState } from 'react';
import {
  ArrowRightStartOnRectangleIcon as LogOut,
  KeyIcon as KeyRound,
} from '@heroicons/react/24/outline';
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
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-4">
      <div className="w-full max-w-[460px] bg-white border border-[#E6E6E6] rounded-[24px] p-7 sm:p-8 shadow-[0_20px_50px_rgba(20,20,20,0.1)] flex flex-col gap-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-fira font-semibold text-[10.5px] text-[#3D3D3D] uppercase">
              KEAMANAN AKUN WAJIB
            </p>
            <h1 className="font-display font-medium text-[24px] text-[#1C1C1C] mt-1">
              Ganti Kata Sandi Baru
            </h1>
          </div>
          <button
            type="button"
            onClick={logout}
            className="bg-[#F5F5F5] hover:bg-[#DDF1EC] border border-[#E6E6E6] text-[#1C1C1C] rounded-full px-3.5 py-2 text-[12px] font-jakarta font-medium flex items-center gap-1.5"
          >
            <LogOut aria-hidden="true" className="size-3.5" />
            <span>Keluar</span>
          </button>
        </div>

        <p className="font-jakarta text-[13.5px] text-[#3D3D3D]">
          Halo <span className="font-bold text-[#1C1C1C]">{user?.name}</span>, demi keamanan akun
          Anda wajib mengganti kata sandi sementara sebelum mengakses portal. Minimal 10 karakter
          kombinasi huruf dan angka.
        </p>

        {error && (
          <div
            role="alert"
            className="bg-red-50 border border-red-200 text-red-800 rounded-[10px] px-4 py-3 font-jakarta text-[13px]"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="cur-pwd" className="font-jakarta font-bold text-[12.5px] text-[#1C1C1C]">
              Kata Sandi Saat Ini
            </label>
            <input
              id="cur-pwd"
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full min-h-[44px] bg-[#F5F5F5] border border-[#E6E6E6] rounded-[10px] px-3.5 py-2.5 font-jakarta text-[13.5px] text-[#1C1C1C]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="new-pwd" className="font-jakarta font-bold text-[12.5px] text-[#1C1C1C]">
              Kata Sandi Baru (min. 10 karakter, huruf &amp; angka)
            </label>
            <input
              id="new-pwd"
              type="password"
              required
              minLength={10}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full min-h-[44px] bg-[#F5F5F5] border border-[#E6E6E6] rounded-[10px] px-3.5 py-2.5 font-jakarta text-[13.5px] text-[#1C1C1C]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="conf-pwd" className="font-jakarta font-bold text-[12.5px] text-[#1C1C1C]">
              Konfirmasi Kata Sandi Baru
            </label>
            <input
              id="conf-pwd"
              type="password"
              required
              minLength={10}
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
              className="w-full min-h-[44px] bg-[#F5F5F5] border border-[#E6E6E6] rounded-[10px] px-3.5 py-2.5 font-jakarta text-[13.5px] text-[#1C1C1C]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-1 bg-[#1C1C1C] hover:bg-[#3D3D3D] disabled:opacity-60 min-h-[48px] rounded-full px-5 py-2.5 font-jakarta font-medium text-[14px] text-[#DDF1EC] flex items-center justify-center gap-2 transition-colors"
          >
            <KeyRound aria-hidden="true" className="size-4 text-[#E6E6E6]" />
            <span>{submitting ? 'Menyimpan...' : 'Simpan Kata Sandi Baru'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
