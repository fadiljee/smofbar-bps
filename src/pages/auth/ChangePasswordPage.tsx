import React, { useState } from 'react';
import { Eye, EyeOff, KeyRound, Lock, LogOut } from 'lucide-react';
import { AuthSkyLayout } from '../../components/auth/AuthSkyLayout';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { useAuth } from '../../context/AuthContext';
import { extractErrorMessage } from '../../lib/api';

export function ChangePasswordPage() {
  const { user, changePassword, logout } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 10) {
      setError('Kata sandi baru minimal 10 karakter.');
      return;
    }
    if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      setError('Kata sandi baru wajib mengandung kombinasi huruf dan angka.');
      return;
    }
    if (password !== confirmation) {
      setError('Konfirmasi kata sandi baru tidak cocok.');
      return;
    }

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
    <AuthSkyLayout
      cardClassName="max-w-[440px]"
      headerAction={
        <button
          type="button"
          onClick={logout}
          className="btn-white px-4 min-h-11 sm:min-h-9 text-[13px]"
        >
          <LogOut aria-hidden="true" className="size-4" />
          <span>Keluar</span>
        </button>
      }
    >
      <div className="flex flex-col items-center text-center">
        <div className="auth-icon-badge">
          <KeyRound className="size-6 text-[#0A58CA]" aria-hidden="true" />
        </div>

        <div className="space-y-1.5 mt-4 mb-5">
          <span className="chip">Keamanan akun wajib</span>
          <h1 className="font-display font-semibold text-[23px] sm:text-[25px] text-[#0F172A] leading-tight mt-2">
            Perbarui Kata Sandi
          </h1>
          <p className="text-[13.5px] text-[#334155] leading-relaxed">
            Akun <span className="font-semibold text-[#0F172A]">{user?.name}</span> wajib mengganti
            kata sandi sementara sebelum masuk ke portal.
          </p>
        </div>
      </div>

      {error && (
        <div className="mb-4" id="change-password-error">
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="space-y-1.5">
          <label htmlFor="cur-pwd" className="block text-[12px] font-semibold text-[#334155]">
            Kata sandi saat ini
          </label>
          <div className="relative">
            <Lock
              aria-hidden="true"
              className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#526075]"
            />
            <input
              id="cur-pwd"
              name="current_password"
              type={showCurrent ? 'text' : 'password'}
              autoComplete="current-password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Masukkan kata sandi saat ini"
              className="w-full min-h-12 rounded-xl border border-[#7A8CA3]/75 bg-[#F1F5F9]/90 pl-10 pr-12 text-[16px] sm:text-[14px] text-[#0F172A] placeholder:text-[#526075] focus-visible:outline-none focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF] focus-visible:bg-white transition-[background-color,border-color,box-shadow]"
            />
            <button
              type="button"
              onClick={() => setShowCurrent((p) => !p)}
              aria-pressed={showCurrent}
              aria-label={showCurrent ? 'Sembunyikan kata sandi saat ini' : 'Tampilkan kata sandi saat ini'}
              className="absolute right-0.5 top-1/2 -translate-y-1/2 size-11 sm:size-9 rounded-xl text-[#526075] hover:text-[#0F172A] hover:bg-[#DCE5F0]/60 flex items-center justify-center transition-colors"
            >
              {showCurrent ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="new-pwd" className="block text-[12px] font-semibold text-[#334155]">
            Kata sandi baru
          </label>
          <p id="new-pwd-hint" className="text-[12px] text-[#526075]">
            Minimal 10 karakter dengan huruf dan angka
          </p>
          <div className="relative">
            <Lock
              aria-hidden="true"
              className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#526075]"
            />
            <input
              id="new-pwd"
              name="password"
              type={showNew ? 'text' : 'password'}
              autoComplete="new-password"
              aria-describedby="new-pwd-hint"
              required
              minLength={10}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi baru"
              className="w-full min-h-12 rounded-xl border border-[#7A8CA3]/75 bg-[#F1F5F9]/90 pl-10 pr-12 text-[16px] sm:text-[14px] text-[#0F172A] placeholder:text-[#526075] focus-visible:outline-none focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF] focus-visible:bg-white transition-[background-color,border-color,box-shadow]"
            />
            <button
              type="button"
              onClick={() => setShowNew((p) => !p)}
              aria-pressed={showNew}
              aria-label={showNew ? 'Sembunyikan kata sandi baru' : 'Tampilkan kata sandi baru'}
              className="absolute right-0.5 top-1/2 -translate-y-1/2 size-11 sm:size-9 rounded-xl text-[#526075] hover:text-[#0F172A] hover:bg-[#DCE5F0]/60 flex items-center justify-center transition-colors"
            >
              {showNew ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="conf-pwd" className="block text-[12px] font-semibold text-[#334155]">
            Konfirmasi kata sandi baru
          </label>
          <div className="relative">
            <Lock
              aria-hidden="true"
              className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#526075]"
            />
            <input
              id="conf-pwd"
              name="password_confirmation"
              type={showConfirm ? 'text' : 'password'}
              autoComplete="new-password"
              required
              minLength={10}
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
              placeholder="Ulangi kata sandi baru"
              className="w-full min-h-12 rounded-xl border border-[#7A8CA3]/75 bg-[#F1F5F9]/90 pl-10 pr-12 text-[16px] sm:text-[14px] text-[#0F172A] placeholder:text-[#526075] focus-visible:outline-none focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF] focus-visible:bg-white transition-[background-color,border-color,box-shadow]"
            />
            <button
              type="button"
              onClick={() => setShowConfirm((p) => !p)}
              aria-pressed={showConfirm}
              aria-label={showConfirm ? 'Sembunyikan konfirmasi kata sandi' : 'Tampilkan konfirmasi kata sandi'}
              className="absolute right-0.5 top-1/2 -translate-y-1/2 size-11 sm:size-9 rounded-xl text-[#526075] hover:text-[#0F172A] hover:bg-[#DCE5F0]/60 flex items-center justify-center transition-colors"
            >
              {showConfirm ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn-brand w-full min-h-12 mt-1 text-[14px]"
        >
          <KeyRound aria-hidden="true" className="size-4" />
          <span>{submitting ? 'Menyimpan...' : 'Simpan Kata Sandi Baru'}</span>
        </button>
      </form>
    </AuthSkyLayout>
  );
}
