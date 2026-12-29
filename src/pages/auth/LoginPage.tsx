import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Eye, EyeOff, FileText, Lock, Mail, ShieldCheck, UserX } from 'lucide-react';
import { AuthSkyLayout } from '../../components/auth/AuthSkyLayout';
import { BpsLogoBadge } from '../../components/common/VisualAssets';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { useAuth } from '../../context/AuthContext';
import { extractErrorMessage } from '../../lib/api';
import { withBasePath } from '../../lib/routes';

export function LoginPage() {
  const { login } = useAuth();
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotHelp, setShowForgotHelp] = useState(false);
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
    <AuthSkyLayout>
      <div className="flex flex-col items-center text-center">
        <BpsLogoBadge className="h-20 sm:h-24 w-auto" />

        <div className="space-y-1.5 mt-4 mb-6">
          <h1 className="font-display font-semibold text-[23px] sm:text-[25px] text-[#0F172A] leading-tight">
            Masuk ke SMOFBAR
          </h1>
          <p className="text-[13.5px] leading-relaxed text-[#334155] max-w-[310px] mx-auto">
            Gunakan NIP atau email dinas BPS Kabupaten Bangka Barat untuk mengakses portal
          </p>
        </div>
      </div>

      {error && (
        <div className="mb-4" id="login-error-banner">
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="space-y-1.5">
          <label
            htmlFor="portal-login-id"
            className="block text-[12px] font-semibold text-[#334155]"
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
              className="w-full min-h-12 rounded-xl border border-[#7A8CA3]/75 bg-[#F1F5F9]/90 pl-10 pr-4 text-[16px] sm:text-[14px] text-[#0F172A] placeholder:text-[#526075] focus-visible:outline-none focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF] focus-visible:bg-white transition-[background-color,border-color,box-shadow]"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="portal-login-password"
            className="block text-[12px] font-semibold text-[#334155]"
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
              className="w-full min-h-12 rounded-xl border border-[#7A8CA3]/75 bg-[#F1F5F9]/90 pl-10 pr-12 text-[16px] sm:text-[14px] text-[#0F172A] placeholder:text-[#526075] focus-visible:outline-none focus-visible:border-[#0B63CE] focus-visible:ring-4 focus-visible:ring-[#E8F3FF] focus-visible:bg-white transition-[background-color,border-color,box-shadow]"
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

        <div className="flex justify-end -mt-1">
          <button
            type="button"
            aria-expanded={showForgotHelp}
            onClick={() => setShowForgotHelp((prev) => !prev)}
            className="text-[12px] font-medium text-[#0A58CA] hover:underline min-h-9 sm:min-h-8 px-1 inline-flex items-center"
          >
            Lupa kata sandi?
          </button>
        </div>

        <AnimatePresence initial={false}>
          {showForgotHelp && (
            <motion.p
              key="forgot-help"
              role="status"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-xl bg-[#E8F3FF]/85 border border-[#93C5FD]/70 px-3.5 py-2.5 text-[12px] text-[#0F172A] leading-relaxed"
            >
              Reset kata sandi dilakukan oleh Admin PTI BPS Kabupaten Bangka Barat. Hubungi tim PTI jika lupa kata sandi akun dinas Anda.
            </motion.p>
          )}
        </AnimatePresence>

        <button
          type="submit"
          disabled={submitting}
          className="btn-brand w-full min-h-12 mt-1 text-[14px]"
        >
          {submitting ? 'Memverifikasi...' : 'Masuk ke Portal'}
        </button>
      </form>

      <div className="mt-6 flex items-center gap-3">
        <span aria-hidden="true" className="flex-1 border-t border-dashed border-[#CBD5E1]" />
        <span className="text-[12px] text-[#526075] shrink-0">Informasi Portal</span>
        <span aria-hidden="true" className="flex-1 border-t border-dashed border-[#CBD5E1]" />
      </div>

      <div className="mt-3.5 grid grid-cols-3 gap-2">
        <a
          href={withBasePath('/privacy-policy')}
          className="min-h-11 rounded-xl bg-white/90 hover:bg-[#EDF5FF] border border-[#DCE5F0] hover:border-[#93C5FD] text-[12px] font-medium text-[#334155] hover:text-[#0A58CA] inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 px-1.5 py-2 shadow-2xs transition-colors whitespace-nowrap"
        >
          <ShieldCheck className="size-4 sm:size-3.5 shrink-0" aria-hidden="true" />
          <span>Privasi</span>
        </a>
        <a
          href={withBasePath('/terms-conditions')}
          className="min-h-11 rounded-xl bg-white/90 hover:bg-[#EDF5FF] border border-[#DCE5F0] hover:border-[#93C5FD] text-[12px] font-medium text-[#334155] hover:text-[#0A58CA] inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 px-1.5 py-2 shadow-2xs transition-colors whitespace-nowrap"
        >
          <FileText className="size-4 sm:size-3.5 shrink-0" aria-hidden="true" />
          <span>Ketentuan</span>
        </a>
        <a
          href={withBasePath('/data-deletion')}
          className="min-h-11 rounded-xl bg-white/90 hover:bg-[#EDF5FF] border border-[#DCE5F0] hover:border-[#93C5FD] text-[12px] font-medium text-[#334155] hover:text-[#0A58CA] inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 px-1.5 py-2 shadow-2xs transition-colors whitespace-nowrap"
        >
          <UserX className="size-4 sm:size-3.5 shrink-0" aria-hidden="true" />
          <span>Hapus Data</span>
        </a>
      </div>
    </AuthSkyLayout>
  );
}
