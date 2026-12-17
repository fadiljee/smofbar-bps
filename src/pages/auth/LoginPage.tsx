import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRightIcon,
  EnvelopeIcon as Mail,
  EyeIcon as Eye,
  EyeSlashIcon as EyeOff,
  LockClosedIcon as Lock,
} from '@heroicons/react/24/outline';
import { BpsLogoBadge } from '../../components/common/VisualAssets';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { useAuth } from '../../context/AuthContext';
import { extractErrorMessage } from '../../lib/api';

const PLACEHOLDER_SAMPLES = [
  '199408152019031002',
  'pegawai@bps.go.id',
  'tim.nerwilis@bps.go.id',
];

function useTypewriterPlaceholder(active: boolean) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setText('NIP atau nama@bps.go.id');
      return;
    }

    let sampleIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timerId = 0;

    const step = () => {
      const target = PLACEHOLDER_SAMPLES[sampleIdx];
      if (!deleting) {
        charIdx += 1;
        setText(target.slice(0, charIdx));
        if (charIdx >= target.length) {
          deleting = true;
          timerId = window.setTimeout(step, 1600);
          return;
        }
        timerId = window.setTimeout(step, 68);
      } else {
        charIdx -= 1;
        setText(target.slice(0, Math.max(0, charIdx)));
        if (charIdx <= 0) {
          deleting = false;
          sampleIdx = (sampleIdx + 1) % PLACEHOLDER_SAMPLES.length;
          timerId = window.setTimeout(step, 340);
          return;
        }
        timerId = window.setTimeout(step, 36);
      }
    };

    timerId = window.setTimeout(step, 350);
    return () => window.clearTimeout(timerId);
  }, [active]);

  return text;
}

export function LoginPage() {
  const { login } = useAuth();
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [focusedField, setFocusedField] = useState<'id' | 'password' | null>(null);
  const [idPulseKey, setIdPulseKey] = useState(0);
  const [pwdPulseKey, setPwdPulseKey] = useState(0);
  const [typingField, setTypingField] = useState<'id' | 'password' | null>(null);
  const typingTimerRef = useRef<number | null>(null);

  const showTypewriter = !loginId && focusedField !== 'id';
  const animatedPlaceholder = useTypewriterPlaceholder(showTypewriter);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current !== null) {
        window.clearTimeout(typingTimerRef.current);
      }
    };
  }, []);

  const triggerTypingPulse = (field: 'id' | 'password') => {
    setTypingField(field);
    if (field === 'id') {
      setIdPulseKey((k) => k + 1);
    } else {
      setPwdPulseKey((k) => k + 1);
    }
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
    }
    typingTimerRef.current = window.setTimeout(() => {
      setTypingField(null);
    }, 240);
  };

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

  const idProgress = Math.min(100, Math.round((loginId.length / 18) * 100));
  const pwdProgress = Math.min(100, Math.round((password.length / 10) * 100));

  return (
    <div className="relative min-h-screen w-full bg-[#F5F5F5] flex flex-col justify-between overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-[#DDF1EC]/80 blur-3xl"
      />

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-[440px] rounded-[32px] bg-white p-7 sm:p-9 shadow-[0_20px_50px_-12px_rgba(20,20,20,0.10),0_2px_8px_rgba(20,20,20,0.04)] ring-4 ring-white/80 border border-[#E6E6E6]/80">
          <div className="flex flex-col items-center gap-2.5 mb-5">
            <BpsLogoBadge className="h-20 sm:h-24 w-auto shrink-0" />
          </div>

          <div className="text-center space-y-1.5 mb-7">
            <h1 className="font-display font-bold text-[26px] sm:text-[28px] text-[#1C1C1C] tracking-[-0.03em] leading-tight">
              Masuk ke SMOFBAR
            </h1>
            <p className="text-[14px] leading-relaxed text-[#3D3D3D] max-w-[330px] mx-auto">
              Gunakan NIP atau email dinas BPS Kabupaten Bangka Barat untuk mengakses ruang kerja tim.
            </p>
          </div>

          {error && (
            <div className="mb-5">
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* NIP / Email Input with Typewriter Placeholder & Keystroke Shimmer */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="portal-login-id"
                  className={`text-[13px] font-semibold transition-colors duration-200 ${
                    focusedField === 'id' ? 'text-[#0A6E61]' : 'text-[#1C1C1C]'
                  }`}
                >
                  NIP atau Email Dinas
                </label>
                {loginId.length > 0 && (
                  <span className="text-[11px] font-medium text-[#0A6E61] tabular-nums transition-opacity">
                    {loginId.length} karakter
                  </span>
                )}
              </div>

              <div
                className={`relative rounded-2xl overflow-hidden transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-200 ${
                  focusedField === 'id'
                    ? 'ring-4 ring-[#DDF1EC] border border-[#0F9D8A] bg-white'
                    : 'border border-[#E6E6E6] bg-[#F5F5F5]'
                }`}
              >
                <Mail
                  aria-hidden="true"
                  className={`size-[18px] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-200 ${
                    typingField === 'id'
                      ? 'text-[#0A6E61] scale-115'
                      : focusedField === 'id'
                      ? 'text-[#0A6E61] scale-105'
                      : 'text-[#6B6B6B]'
                  }`}
                />

                {showTypewriter && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-11 right-4 flex items-center text-[14px] text-[#6B6B6B] select-none overflow-hidden"
                  >
                    <span className="truncate">{animatedPlaceholder}</span>
                    <span className="animate-typing-caret ml-0.5 inline-block h-4 w-[1.5px] bg-[#0A6E61] rounded-full shrink-0" />
                  </div>
                )}

                <input
                  id="portal-login-id"
                  type="text"
                  required
                  autoComplete="username"
                  value={loginId}
                  onFocus={() => setFocusedField('id')}
                  onBlur={() => setFocusedField((prev) => (prev === 'id' ? null : prev))}
                  onChange={(e) => {
                    setLoginId(e.target.value);
                    triggerTypingPulse('id');
                  }}
                  placeholder={focusedField === 'id' ? 'NIP atau nama@bps.go.id' : ''}
                  className="w-full h-12 bg-transparent pl-11 pr-4 text-[14px] text-[#1C1C1C] placeholder:text-[#6B6B6B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0A6E61] rounded-2xl"
                />

                {/* Animated typing progress + keystroke shimmer bar */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-transparent overflow-hidden"
                >
                  <div
                    className="h-full bg-gradient-to-r from-[#4DB6AC] to-[#0F9D8A] transition-[width] duration-200 ease-out"
                    style={{ width: `${focusedField === 'id' ? Math.max(8, idProgress) : idProgress}%` }}
                  />
                  {idPulseKey > 0 && (
                    <span
                      key={idPulseKey}
                      className="animate-typing-shimmer absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/90 to-transparent"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Password Input with Live Typing Dots & Shimmer */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="portal-login-password"
                  className={`text-[13px] font-semibold transition-colors duration-200 ${
                    focusedField === 'password' ? 'text-[#0A6E61]' : 'text-[#1C1C1C]'
                  }`}
                >
                  Kata Sandi
                </label>
                {password.length > 0 && (
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {[0, 1, 2, 3].map((idx) => (
                      <span
                        key={idx}
                        className={`h-1.5 w-3 rounded-full transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-200 ${
                          password.length >= (idx + 1) * 3
                            ? 'bg-[#0A6E61] scale-100'
                            : 'bg-[#E6E6E6] scale-95'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div
                className={`relative rounded-2xl overflow-hidden transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-200 ${
                  focusedField === 'password'
                    ? 'ring-4 ring-[#DDF1EC] border border-[#0F9D8A] bg-white'
                    : 'border border-[#E6E6E6] bg-[#F5F5F5]'
                }`}
              >
                <Lock
                  aria-hidden="true"
                  className={`size-[18px] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-200 ${
                    typingField === 'password'
                      ? 'text-[#0A6E61] scale-115'
                      : focusedField === 'password'
                      ? 'text-[#0A6E61] scale-105'
                      : 'text-[#6B6B6B]'
                  }`}
                />

                <input
                  id="portal-login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField((prev) => (prev === 'password' ? null : prev))}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    triggerTypingPulse('password');
                  }}
                  placeholder="Masukkan kata sandi"
                  className="w-full h-12 bg-transparent pl-11 pr-12 text-[14px] text-[#1C1C1C] placeholder:text-[#6B6B6B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0A6E61] rounded-2xl"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 size-9 rounded-xl text-[#6B6B6B] hover:text-[#1C1C1C] hover:bg-[#E6E6E6]/60 flex items-center justify-center cursor-pointer transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="size-4" aria-hidden="true" />
                  ) : (
                    <Eye className="size-4" aria-hidden="true" />
                  )}
                </button>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-transparent overflow-hidden"
                >
                  <div
                    className="h-full bg-gradient-to-r from-[#4DB6AC] to-[#0F9D8A] transition-[width] duration-200 ease-out"
                    style={{
                      width: `${focusedField === 'password' ? Math.max(8, pwdProgress) : pwdProgress}%`,
                    }}
                  />
                  {pwdPulseKey > 0 && (
                    <span
                      key={pwdPulseKey}
                      className="animate-typing-shimmer absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/90 to-transparent"
                    />
                  )}
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="group w-full h-12 mt-2 rounded-xl bg-[#0A6E61] hover:bg-[#085A4F] active:scale-[0.99] disabled:opacity-60 text-white font-semibold text-[14px] shadow-xs inline-flex items-center justify-center gap-2 transition-[background-color,transform] duration-150 cursor-pointer"
            >
              <span>{submitting ? 'Memverifikasi...' : 'Masuk ke Portal'}</span>
              <ArrowRightIcon
                aria-hidden="true"
                className="size-4 stroke-[2] transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#E6E6E6] text-center">
            <p className="text-[12px] text-[#6B6B6B] leading-relaxed">
              Hak akses Anggota Tim, Ketua Tim, dan Admin Super otomatis menyesuaikan akun dinas Anda.
            </p>
          </div>
        </div>
      </main>

      <footer className="relative z-10 py-5 text-center text-[12px] text-[#6B6B6B]">
        BPS Kabupaten Bangka Barat · Smart Office (SMOFBAR)
      </footer>
    </div>
  );
}
