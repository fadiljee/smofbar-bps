import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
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
    <div className="min-h-[100dvh] w-full bg-[#F4F7FB] flex flex-col justify-between">
      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-[440px] rounded-[24px] bg-white p-5 sm:p-8 shadow-sm border border-[#DCE5F0]">
          <div className="flex flex-col items-center gap-2 mb-5">
            <BpsLogoBadge className="h-20 sm:h-24 w-auto shrink-0" />
          </div>

          <div className="text-center space-y-1.5 mb-6">
            <h1 className="font-display font-semibold text-[24px] sm:text-[26px] text-[#0F172A] leading-tight">
              Masuk ke SMOFBAR
            </h1>
            <p className="text-[14px] leading-relaxed text-[#526075] max-w-[330px] mx-auto">
              Gunakan NIP atau email dinas BPS Kabupaten Bangka Barat untuk mengakses portal
            </p>
          </div>

          {error && (
            <div className="mb-5" id="login-error-banner">
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="portal-login-id"
                className="block text-[13px] font-semibold text-[#0F172A]"
              >
                NIP atau email dinas
              </label>

              <div className="relative">
                <Mail
                  aria-hidden="true"
                  className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#526075]"
                />
                <input
                  id="portal-login-id"
                  name="login_id"
                  type="text"
                  required
                  autoComplete="username"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  aria-invalid={error ? 'true' : undefined}
                  aria-describedby={error ? 'login-error-banner' : undefined}
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  placeholder="NIP atau email BPS"
                  className="w-full min-h-12 rounded-xl border border-[#7A8CA3] bg-[#F4F7FB] pl-10 pr-4 text-[16px] sm:text-[14px] text-[#0F172A] placeholder:text-[#526075] focus-visible:outline-none focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF] focus-visible:bg-white transition-[background-color,border-color,box-shadow]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="portal-login-password"
                className="block text-[13px] font-semibold text-[#0F172A]"
              >
                Kata sandi
              </label>

              <div className="relative">
                <Lock
                  aria-hidden="true"
                  className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#526075]"
                />
                <input
                  id="portal-login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  aria-invalid={error ? 'true' : undefined}
                  aria-describedby={error ? 'login-error-banner' : undefined}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full min-h-12 rounded-xl border border-[#7A8CA3] bg-[#F4F7FB] pl-10 pr-12 text-[16px] sm:text-[14px] text-[#0F172A] placeholder:text-[#526075] focus-visible:outline-none focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF] focus-visible:bg-white transition-[background-color,border-color,box-shadow]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-pressed={showPassword}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  className="absolute right-0.5 top-1/2 -translate-y-1/2 size-11 sm:size-9 rounded-xl text-[#526075] hover:text-[#0F172A] hover:bg-[#DCE5F0]/60 flex items-center justify-center transition-colors"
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
              className="btn-brand w-full min-h-12 mt-2 text-[14px]"
            >
              {submitting ? 'Memverifikasi...' : 'Masuk ke Portal'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#DCE5F0] text-center space-y-2">
            <p className="text-[12px] text-[#526075] leading-relaxed">
              Hak akses menyesuaikan akun dinas Anda. Hubungi Admin PTI jika lupa kata sandi.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-[12px]">
              <a
                href="/privacy-policy"
                className="text-[#0A58CA] hover:underline font-medium min-h-11 inline-flex items-center px-1"
              >
                Kebijakan Privasi
              </a>
              <a
                href="/data-deletion"
                className="text-[#0A58CA] hover:underline font-medium min-h-11 inline-flex items-center px-1"
              >
                Hapus Data
              </a>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-4 px-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] text-center text-[12px] text-[#526075]">
        BPS Kabupaten Bangka Barat · SMOFBAR
      </footer>
    </div>
  );
}
