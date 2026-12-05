import React, { useState } from 'react';
import { KeyRound, LogOut } from 'lucide-react';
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
    <div className="min-h-screen bg-[#0c343d] flex items-center justify-center p-4">
      <div className="w-full max-w-[460px] bg-white border border-[#d6e0de] rounded-[16px] p-7 sm:p-8 shadow-2xl flex flex-col gap-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-fira font-bold text-[10.5px] text-[#134f5c] uppercase">
              KEAMANAN AKUN WAJIB
            </p>
            <h1 className="font-display font-extrabold text-[22px] text-[#0e1d21] mt-1">
              Ganti Kata Sandi Baru
            </h1>
          </div>
          <button
            type="button"
            onClick={logout}
            className="bg-[#eef3f1] hover:bg-[#dce6e3] text-[#0e1d21] rounded-[8px] px-3 py-2 text-[12px] font-jakarta font-semibold flex items-center gap-1.5"
          >
            <LogOut aria-hidden="true" className="size-3.5" />
            <span>Keluar</span>
          </button>
        </div>

        <p className="font-jakarta text-[13.5px] text-[#3d5258]">
          Halo <span className="font-bold text-[#0e1d21]">{user?.name}</span>, demi keamanan akun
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
            <label htmlFor="cur-pwd" className="font-jakarta font-bold text-[12.5px] text-[#0e1d21]">
              Kata Sandi Saat Ini
            </label>
            <input
              id="cur-pwd"
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full min-h-[44px] bg-[#f7f9f8] border border-[#d6e0de] rounded-[10px] px-3.5 py-2.5 font-jakarta text-[13.5px] text-[#0e1d21]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="new-pwd" className="font-jakarta font-bold text-[12.5px] text-[#0e1d21]">
              Kata Sandi Baru (min. 10 karakter, huruf &amp; angka)
            </label>
            <input
              id="new-pwd"
              type="password"
              required
              minLength={10}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full min-h-[44px] bg-[#f7f9f8] border border-[#d6e0de] rounded-[10px] px-3.5 py-2.5 font-jakarta text-[13.5px] text-[#0e1d21]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="conf-pwd" className="font-jakarta font-bold text-[12.5px] text-[#0e1d21]">
              Konfirmasi Kata Sandi Baru
            </label>
            <input
              id="conf-pwd"
              type="password"
              required
              minLength={10}
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
              className="w-full min-h-[44px] bg-[#f7f9f8] border border-[#d6e0de] rounded-[10px] px-3.5 py-2.5 font-jakarta text-[13.5px] text-[#0e1d21]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-1 bg-[#134f5c] hover:bg-[#0c343d] disabled:opacity-60 min-h-[46px] rounded-[10px] px-5 py-2.5 font-jakarta font-bold text-[14px] text-white flex items-center justify-center gap-2 transition-colors"
          >
            <KeyRound aria-hidden="true" className="size-4 text-[#facc15]" />
            <span>{submitting ? 'Menyimpan...' : 'Simpan Kata Sandi Baru'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
