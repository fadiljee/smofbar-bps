import React, { useState } from 'react';
import { ArrowLeft, Lock, ShieldCheck, User } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../../components/ui/alert';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { useAuth } from '../../context/AuthContext';
import { extractErrorMessage } from '../../lib/api';

interface DashboardLoginPageProps {
  onSuccess?: () => void;
  onBack?: () => void;
}

export function DashboardLoginPage({ onSuccess, onBack }: DashboardLoginPageProps) {
  const { user, login } = useAuth();
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const loggedIn = await login(loginId.trim(), password);
      const isLeader = loggedIn.teams.some((t) => t.role === 'admin');
      if (!loggedIn.is_super_admin && !isLeader) {
        setError(
          'Akun ini berstatus Anggota Tim. Dashboard Panel hanya untuk akun Ketua Tim atau Admin Super.'
        );
        return;
      }
      onSuccess?.();
    } catch (err) {
      setError(extractErrorMessage(err, 'NIP/Email atau kata sandi salah.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-[440px] border-slate-800 bg-white shadow-2xl">
        <CardHeader className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="size-10 rounded-lg bg-slate-900 text-white flex items-center justify-center">
              <ShieldCheck aria-hidden="true" className="size-5 text-amber-400" />
            </div>
            <Badge variant="default">Dashboard Panel</Badge>
          </div>
          <div className="space-y-1">
            <CardTitle className="text-xl font-bold">Login Dashboard Panel</CardTitle>
            <CardDescription>
              Masuk menggunakan akun <strong>Ketua Tim</strong> (kelola konten tim) atau{' '}
              <strong>Admin Super</strong> (kelola user tiap tim &amp; log aktivitas).
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {user && !user.can_access_admin && (
            <Alert>
              <AlertTitle>Sesi saat ini: {user.name} (Anggota Tim)</AlertTitle>
              <AlertDescription>
                Silakan masuk dengan akun Ketua Tim atau Admin Super untuk membuka Dashboard Panel.
              </AlertDescription>
            </Alert>
          )}

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="dash-login-id">NIP atau Email Akun Tim / Admin Super</Label>
              <div className="relative">
                <User
                  aria-hidden="true"
                  className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                />
                <Input
                  id="dash-login-id"
                  type="text"
                  required
                  autoComplete="username"
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  placeholder="NIP atau email akun tim / admin"
                  className="pl-9"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="dash-login-password">Kata Sandi</Label>
              <div className="relative">
                <Lock
                  aria-hidden="true"
                  className="size-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                />
                <Input
                  id="dash-login-password"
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

            <Button type="submit" disabled={submitting} className="w-full">
              <ShieldCheck aria-hidden="true" className="size-4" />
              <span>{submitting ? 'Memverifikasi...' : 'Masuk Dashboard Panel'}</span>
            </Button>
          </form>
        </CardContent>

        {onBack && (
          <CardFooter className="border-t border-slate-100 pt-4">
            <Button variant="ghost" onClick={onBack} className="w-full">
              <ArrowLeft aria-hidden="true" className="size-4" />
              <span>{user ? 'Kembali ke Home Page' : 'Kembali ke Login User Umum'}</span>
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
