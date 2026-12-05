import React, { useState } from 'react';
import { ArrowRight, Lock, LogIn, ShieldCheck, User } from 'lucide-react';
import { BpsLogoBadge } from '../../components/common/VisualAssets';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { useAuth } from '../../context/AuthContext';
import { extractErrorMessage } from '../../lib/api';

interface LoginPageProps {
  onSwitchToDashboardLogin?: () => void;
}

export function LoginPage({ onSwitchToDashboardLogin }: LoginPageProps) {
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
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-[440px] border-slate-200 shadow-lg">
        <CardHeader className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <BpsLogoBadge className="h-[36px] w-[72px] shrink-0" />
            <Badge variant="secondary">Portal User Umum</Badge>
          </div>
          <div className="space-y-1">
            <CardTitle className="text-xl font-bold">Masuk Home Page SMOFBAR</CardTitle>
            <CardDescription>
              Login akun pegawai (Anggota Tim) menggunakan NIP atau email dinas BPS Kab. Bangka
              Barat.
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
              <Label htmlFor="portal-login-id">NIP atau Email Dinas</Label>
              <div className="relative">
                <User
                  aria-hidden="true"
                  className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                />
                <Input
                  id="portal-login-id"
                  type="text"
                  required
                  autoComplete="username"
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  placeholder="199001012015011001 atau nama@bps.go.id"
                  className="pl-9"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="portal-login-password">Kata Sandi</Label>
              <div className="relative">
                <Lock
                  aria-hidden="true"
                  className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                />
                <Input
                  id="portal-login-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="pl-9"
                />
              </div>
            </div>

            <Button type="submit" disabled={submitting} className="w-full bg-[#0c343d] hover:bg-[#134f5c]">
              <LogIn aria-hidden="true" className="size-4" />
              <span>{submitting ? 'Memverifikasi...' : 'Masuk ke Home Page'}</span>
            </Button>
          </form>
        </CardContent>

        {onSwitchToDashboardLogin && (
          <CardFooter className="flex flex-col gap-2 border-t border-slate-100 pt-4">
            <Button
              variant="outline"
              onClick={onSwitchToDashboardLogin}
              className="w-full justify-between"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck aria-hidden="true" className="size-4 text-slate-700" />
                <span>Login Dashboard Panel (Ketua Tim / Admin Super)</span>
              </span>
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
