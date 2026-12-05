import React, { useState } from 'react';
import { Lock, LogIn, User } from 'lucide-react';
import { BpsLogoBadge } from '../../components/common/VisualAssets';
import { useAuth } from '../../context/AuthContext';
import { extractErrorMessage } from '../../lib/api';

export function LoginPage() {
  const { login } = useAuth();
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(loginId.trim(), password);
    } catch (err) {
      setError(extractErrorMessage(err, 'NIP/Email atau password salah.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0c343d] flex items-center justify-center p-4">
      <div className="w-full max-w-[440px] bg-white border border-[#d6e0de] rounded-[16px] p-7 sm:p-8 shadow-2xl flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <BpsLogoBadge className="h-[40px] w-[80px] shrink-0" />
          <div className="leading-tight">
            <p className="font-fira font-bold text-[10.5px] text-[#134f5c] tracking-wider uppercase">
              BPS KAB. BANGKA BARAT (1903)
            </p>
            <h1 className="font-display font-extrabold text-[22px] text-[#0e1d21]">
              Masuk Portal SMOFBAR
            </h1>
          </div>
        </div>

        <p className="font-jakarta text-[13.5px] text-[#3d5258] leading-relaxed">
          Gunakan NIP atau email dinas BPS beserta kata sandi akun Anda untuk mengakses layanan
          kerja internal SMOFBAR.
        </p>

        {error && (
          <div
            role="alert"
            className="bg-red-50 border border-red-200 text-red-800 rounded-[10px] px-4 py-3 font-jakarta text-[13px] font-medium"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="login-id"
              className="font-jakarta font-bold text-[12.5px] text-[#0e1d21]"
            >
              NIP atau Email Dinas
            </label>
            <div className="relative">
              <User
                aria-hidden="true"
                className="size-4 text-[#546a70] absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                id="login-id"
                type="text"
                required
                autoComplete="username"
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                placeholder="199001012015011001 atau nama@bps.go.id"
                className="w-full min-h-[44px] bg-[#f7f9f8] border border-[#d6e0de] rounded-[10px] pl-10 pr-3.5 py-2.5 font-jakarta text-[13.5px] text-[#0e1d21] placeholder:text-[#7c9297]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="login-password"
              className="font-jakarta font-bold text-[12.5px] text-[#0e1d21]"
            >
              Kata Sandi
            </label>
            <div className="relative">
              <Lock
                aria-hidden="true"
                className="size-4 text-[#546a70] absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                id="login-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="w-full min-h-[44px] bg-[#f7f9f8] border border-[#d6e0de] rounded-[10px] pl-10 pr-3.5 py-2.5 font-jakarta text-[13.5px] text-[#0e1d21] placeholder:text-[#7c9297]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-1 bg-[#134f5c] hover:bg-[#0c343d] disabled:opacity-60 min-h-[46px] rounded-[10px] px-5 py-2.5 font-jakarta font-bold text-[14px] text-white flex items-center justify-center gap-2 transition-colors"
          >
            <LogIn aria-hidden="true" className="size-4 text-[#facc15]" />
            <span>{submitting ? 'Memverifikasi...' : 'Masuk ke SMOFBAR'}</span>
          </button>
        </form>

        <p className="font-fira text-[11px] text-[#546a70] text-center">
          Autentikasi sesi aman via Laravel Sanctum SPA Cookie
        </p>
      </div>
    </div>
  );
}
