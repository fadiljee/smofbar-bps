import React, { useState } from 'react';
import { ArrowRight, Lock, User } from 'lucide-react';
import { BpsLogoBadge } from '../../components/common/VisualAssets';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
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
      setError(extractErrorMessage(err, 'NIP/Email atau kata sandi salah.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f5f2] relative overflow-hidden flex items-center justify-center p-4">
      <svg
        aria-hidden="true"
        viewBox="0 0 500 500"
        className="pointer-events-none hidden sm:block absolute -top-24 -right-24 w-[420px] h-[420px]"
      >
        <circle cx="250" cy="250" r="200" fill="none" stroke="#e4e3de" strokeWidth="1" />
        <circle cx="290" cy="220" r="115" fill="#c8f135" fillOpacity="0.6" />
      </svg>

      <Card className="relative z-10 w-full max-w-[440px] bg-white border-[#e4e3de] rounded-[24px] shadow-[0_20px_50px_rgba(17,18,16,0.08)]">
        <CardHeader className="space-y-4 pb-4">
          <div className="flex items-center justify-between gap-2">
            <BpsLogoBadge className="h-[36px] w-[72px] shrink-0 border-[#e4e3de]" />
            <span className="font-fira font-semibold text-[11px] bg-[#c8f135] text-[#111210] px-3 py-1 rounded-full">
              BPS 1903
            </span>
          </div>
          <div className="space-y-1.5">
            <CardTitle className="font-display text-[26px] font-medium text-[#111210] leading-tight">
              Masuk SMOFBAR
            </CardTitle>
            <CardDescription className="text-[#5a5c55] text-[13.5px] leading-relaxed">
              Login menggunakan NIP atau email dinas BPS. Hak akses (Anggota Tim, Ketua Tim, atau
              Admin Super) otomatis menyesuaikan akun Anda.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="portal-login-id" className="text-[#111210]">
                NIP atau Email Dinas
              </Label>
              <div className="relative">
                <User
                  aria-hidden="true"
                  className="size-4 text-[#5a5c55] absolute left-3.5 top-1/2 -translate-y-1/2"
                />
                <Input
                  id="portal-login-id"
                  type="text"
                  required
                  autoComplete="username"
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  placeholder="199001012015011001 atau nama@bps.go.id"
                  className="pl-10 min-h-[44px] rounded-[12px] border-[#e4e3de] bg-[#f6f5f2]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="portal-login-password" className="text-[#111210]">
                Kata Sandi
              </Label>
              <div className="relative">
                <Lock
                  aria-hidden="true"
                  className="size-4 text-[#5a5c55] absolute left-3.5 top-1/2 -translate-y-1/2"
                />
                <Input
                  id="portal-login-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="pl-10 min-h-[44px] rounded-[12px] border-[#e4e3de] bg-[#f6f5f2]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="group w-full min-h-[48px] bg-[#111210] hover:bg-[#262823] disabled:opacity-60 text-white rounded-full pl-6 pr-2 py-2 font-jakarta font-medium text-[14px] flex items-center justify-between transition-colors cursor-pointer"
            >
              <span>{submitting ? 'Memverifikasi...' : 'Masuk ke Portal'}</span>
              <span className="size-8 rounded-full bg-[#c8f135] text-[#111210] flex items-center justify-center transition-transform duration-150 group-hover:translate-x-0.5">
                <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
