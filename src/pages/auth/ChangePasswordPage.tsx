import React, { useState } from 'react';
import { Eye, EyeOff, KeyRound, LogOut } from 'lucide-react';
import { BpsLogoBadge } from '../../components/common/VisualAssets';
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
    <div className="min-h-[100dvh] w-full bg-[#F4F7FB] flex flex-col justify-between">
      <header className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-[max(1.25rem,env(safe-area-inset-top,0px))] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <BpsLogoBadge className="h-8 w-auto shrink-0" />
          <span className="font-display font-semibold text-[15px] text-[#0F172A]">SMOFBAR</span>
        </div>
        <button
          type="button"
          onClick={logout}
          className="btn-white px-4 min-h-11 sm:min-h-9 text-[13px]"
        >
          <LogOut aria-hidden="true" className="size-4" />
          <span>Keluar</span>
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-[460px] rounded-[24px] bg-white p-5 sm:p-8 shadow-sm border border-[#DCE5F0] flex flex-col gap-5">
          <div>
            <span className="chip">Keamanan akun wajib</span>
            <h1 className="font-display font-semibold text-[24px] text-[#0F172A] mt-3 leading-tight">
              Perbarui Kata Sandi
            </h1>
            <p className="text-[14px] text-[#526075] leading-relaxed mt-2">
              Akun <span className="font-semibold text-[#0F172A]">{user?.name}</span> wajib mengganti
              kata sandi sementara sebelum masuk ke portal. Minimal 10 karakter kombinasi huruf dan
              angka.
            </p>
          </div>

          {error && (
            <Alert variant="destructive" id="change-password-error">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="cur-pwd" className="text-[13px] font-semibold text-[#0F172A]">
                Kata sandi saat ini
              </label>
              <div className="relative">
                <input
                  id="cur-pwd"
                  name="current_password"
                  type={showCurrent ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full min-h-12 rounded-xl bg-[#F4F7FB] pl-4 pr-12 text-[16px] sm:text-[14px] text-[#0F172A] border border-[#7A8CA3] focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF] focus-visible:bg-white focus-visible:outline-none transition-[background-color,border-color,box-shadow]"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent((p) => !p)}
                  aria-pressed={showCurrent}
                  aria-label={showCurrent ? 'Sembunyikan kata sandi saat ini' : 'Tampilkan kata sandi saat ini'}
                  className="absolute right-0.5 top-1/2 -translate-y-1/2 size-11 sm:size-9 rounded-xl text-[#526075] hover:bg-[#DCE5F0]/60 flex items-center justify-center"
                >
                  {showCurrent ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="new-pwd" className="text-[13px] font-semibold text-[#0F172A]">
                Kata sandi baru
              </label>
              <p id="new-pwd-hint" className="text-[12px] text-[#526075]">
                Minimal 10 karakter dengan huruf dan angka
              </p>
              <div className="relative">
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
                  className="w-full min-h-12 rounded-xl bg-[#F4F7FB] pl-4 pr-12 text-[16px] sm:text-[14px] text-[#0F172A] border border-[#7A8CA3] focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF] focus-visible:bg-white focus-visible:outline-none transition-[background-color,border-color,box-shadow]"
                />
                <button
                  type="button"
                  onClick={() => setShowNew((p) => !p)}
                  aria-pressed={showNew}
                  aria-label={showNew ? 'Sembunyikan kata sandi baru' : 'Tampilkan kata sandi baru'}
                  className="absolute right-0.5 top-1/2 -translate-y-1/2 size-11 sm:size-9 rounded-xl text-[#526075] hover:bg-[#DCE5F0]/60 flex items-center justify-center"
                >
                  {showNew ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="conf-pwd" className="text-[13px] font-semibold text-[#0F172A]">
                Konfirmasi kata sandi baru
              </label>
              <div className="relative">
                <input
                  id="conf-pwd"
                  name="password_confirmation"
                  type={showConfirm ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  minLength={10}
                  value={confirmation}
                  onChange={(e) => setConfirmation(e.target.value)}
                  className="w-full min-h-12 rounded-xl bg-[#F4F7FB] pl-4 pr-12 text-[16px] sm:text-[14px] text-[#0F172A] border border-[#7A8CA3] focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF] focus-visible:bg-white focus-visible:outline-none transition-[background-color,border-color,box-shadow]"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((p) => !p)}
                  aria-pressed={showConfirm}
                  aria-label={showConfirm ? 'Sembunyikan konfirmasi kata sandi' : 'Tampilkan konfirmasi kata sandi'}
                  className="absolute right-0.5 top-1/2 -translate-y-1/2 size-11 sm:size-9 rounded-xl text-[#526075] hover:bg-[#DCE5F0]/60 flex items-center justify-center"
                >
                  {showConfirm ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-brand w-full min-h-12 mt-2 text-[14px]"
            >
              <KeyRound aria-hidden="true" className="size-4" />
              <span>{submitting ? 'Menyimpan...' : 'Simpan Kata Sandi Baru'}</span>
            </button>
          </form>
        </div>
      </main>

      <footer className="py-4 px-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] text-center text-[12px] text-[#526075]">
        BPS Kabupaten Bangka Barat · SMOFBAR
      </footer>
    </div>
  );
}
