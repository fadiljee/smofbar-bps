import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LiquidGlassIcon } from '../../components/ui/liquid-glass-icon';
import { AnimatePresence, motion } from 'motion/react';
import {
  Download,
  ArrowLeft,
  LogOut,
  Upload,
  Menu as PanelLeft,
  BellRing as BellAlert,
  BookOpen,
  CalendarRange,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  Factory,
  FileText as DocumentText,
  Eye,
  LayoutDashboard,
  Lightbulb as LightBulb,
  Network,
  Newspaper,
  Image as PhotoIcon,
  Plus,
  RefreshCw,
  ScrollText,
  ShieldCheck,
  Layers,
  LayoutGrid,
  Trophy,
  Users,
} from 'lucide-react';
import { ApiErrorCard } from '../../components/common/ApiStateFeedback';
import { BatchPreviewSkeleton } from '../../components/common/PageSkeletons';
import { BpsLogoBadge } from '../../components/common/VisualAssets';
import { ProfileModal } from '../../components/common/ProfileModal';
import { SektoralMonitoringSection } from '../../components/sektoral/SektoralMonitoringSection';
import { UserAvatarMenu } from '../../components/common/UserAvatarMenu';
import { Badge, StatusBadge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { ConfirmDialog } from '../../components/ui/confirm-dialog';
import { Input } from '../../components/ui/input';
import { PaginationBar } from '../../components/ui/pagination';
import { Sheet } from '../../components/ui/sheet';
import { FloatingToast } from '../../components/ui/toast';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { useAuth } from '../../context/AuthContext';
import { useApiQuery } from '../../hooks';
import { API_BASE_URL, api, extractErrorMessage } from '../../lib/api';
import { getInitials } from '../../lib/format';
import { adminTabToPath, normalizePathname, pathToAdminTab, pushUrl } from '../../lib/routes';
import { groupBy } from '../../lib/utils';
import {
  ApiActivityLog,
  ApiActivityMySummary,
  ApiAdminTeam,
  ApiAdminUser,
  ApiFastestCompletion,
  ApiImportBatch,
  PageNavigationProps,
  PaginatedResponse,
} from '../../types';
import { ActivityLogsPanel } from './ActivityLogsPanel';
import { AdminActivitiesPanel } from './AdminActivitiesPanel';
import { AdminEvaluationsPanel } from './AdminEvaluationsPanel';
import { AdminHrPanel } from './AdminHrPanel';
import { AdminSlidesPanel } from './AdminSlidesPanel';
import { AdminSocialSurveyPanel } from './AdminSocialSurveyPanel';
import { DashboardOverviewPanel } from './DashboardOverviewPanel';
import { HeadProgressPanel } from './HeadProgressPanel';
import { SuperAdminHomeMatriksPanel } from './SuperAdminHomeMatriksPanel';
import { SuperAdminInnovationsPanel } from './SuperAdminInnovationsPanel';
import { SuperAdminNewsSyncPanel } from './SuperAdminNewsSyncPanel';
import { SuperAdminPagesPanel } from './SuperAdminPagesPanel';
import { SuperAdminPotretHomePanel } from './SuperAdminPotretHomePanel';
import { SuperAdminTeamsPanel } from './SuperAdminTeamsPanel';
import { SuperAdminUsersPanel } from './SuperAdminUsersPanel';
import { TeamCardsCrudPanel } from './TeamCardsCrudPanel';
import {
  NerwilisNewsCrudCard,
  PartnersCrudCard,
  ProductionSurveysCrudCard,
  SektoralCrudCard,
  ZiEvidencesCrudCard,
} from './TeamSpecialModulesPanel';

export function AdminDashboardPage({ onNavigate, intendedPath }: PageNavigationProps) {
  const { user, isSuperAdmin, isHead, adminTeams, isTeamAdmin, logout } = useAuth();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileTab, setProfileTab] = useState<'profile' | 'password'>('profile');

  const navItems = useMemo(() => {
    const items: { id: string; label: string; group: string; icon: React.ReactNode }[] = [
      {
        id: 'overview',
        label: 'Dashboard',
        group: 'Utama',
        icon: <LayoutDashboard className="size-4 shrink-0" />,
      },
    ];

    if (isSuperAdmin) {
      items.push(
        { id: 'users', label: 'Pengguna & Peran Tim', group: 'Administrasi', icon: <Users className="size-4 shrink-0" /> },
        { id: 'teams', label: 'Tim Kerja & Anggota', group: 'Administrasi', icon: <Layers className="size-4 shrink-0" /> },
        { id: 'pages', label: 'Halaman Portal', group: 'Administrasi', icon: <DocumentText className="size-4 shrink-0" /> },
        { id: 'home-matriks', label: 'Matriks Kegiatan (Home)', group: 'Administrasi', icon: <CalendarRange className="size-4 shrink-0" /> },
        { id: 'home-struktur', label: 'Struktur Tim (Home)', group: 'Administrasi', icon: <Network className="size-4 shrink-0" /> },
        { id: 'innovations', label: 'Inovasi Digital', group: 'Administrasi', icon: <LightBulb className="size-4 shrink-0" /> },
        { id: 'slides', label: 'Potret Statistik (Home)', group: 'Administrasi', icon: <PhotoIcon className="size-4 shrink-0" /> },
        { id: 'evaluations', label: 'Evaluasi SMOFBAR', group: 'Administrasi', icon: <ClipboardCheck className="size-4 shrink-0" /> },
        { id: 'logs', label: 'Log Aktivitas', group: 'Administrasi', icon: <ScrollText className="size-4 shrink-0" /> }
      );
    }

    if (isHead && !isSuperAdmin) {
      items.push(
        { id: 'activities', label: 'Aktivitas & Penugasan', group: 'Monitoring Kepala BPS', icon: <ClipboardList className="size-4 shrink-0" /> },
        { id: 'progress', label: 'Papan Peringkat', group: 'Monitoring Kepala BPS', icon: <Trophy className="size-4 shrink-0" /> },
        { id: 'evaluations', label: 'Evaluasi SMOFBAR', group: 'Monitoring Kepala BPS', icon: <ClipboardCheck className="size-4 shrink-0" /> }
      );
    }

    for (const team of adminTeams) {
      items.push({
        id: `team:${team.code}`,
        label: `Card ${team.name}`,
        group: 'Konten Tim Kerja',
        icon: <LayoutGrid className="size-4 shrink-0" />,
      });
      if (team.code === 'sdm') {
        items.push({
          id: 'mod:hr',
          label: 'SDM: Disiplin & PPNPN',
          group: 'Konten Tim Kerja',
          icon: <Users className="size-4 shrink-0" />,
        });
      }
      if (team.code === 'evaluasi') {
        items.push({
          id: 'mod:evaluations',
          label: 'Evaluasi SMOFBAR',
          group: 'Konten Tim Kerja',
          icon: <ClipboardCheck className="size-4 shrink-0" />,
        });
      }
      if (team.code === 'sosial') {
        items.push(
          {
            id: 'mod:sosial-monitoring',
            label: 'Progres Mitra Sosial',
            group: 'Konten Tim Kerja',
            icon: <ClipboardCheck className="size-4 shrink-0" />,
          },
          {
            id: 'mod:news-sosial',
            label: 'Berita Sosial',
            group: 'Konten Tim Kerja',
            icon: <Newspaper className="size-4 shrink-0" />,
          },
          {
            id: 'mod:slides-sosial',
            label: 'Galeri Foto Sosial',
            group: 'Konten Tim Kerja',
            icon: <PhotoIcon className="size-4 shrink-0" />,
          }
        );
        if (!items.some((item) => item.id === 'mod:news-sync')) {
          items.push({
            id: 'mod:news-sync',
            label: 'Kontrol Berita & Sync',
            group: 'Konten Tim Kerja',
            icon: <RefreshCw className="size-4 shrink-0" />,
          });
        }
      }
      if (team.code === 'nerwilis') {
        items.push({
          id: 'mod:news',
          label: 'Berita Nerwilis',
          group: 'Konten Tim Kerja',
          icon: <Newspaper className="size-4 shrink-0" />,
        });
        if (!items.some((item) => item.id === 'mod:news-sync')) {
          items.push({
            id: 'mod:news-sync',
            label: 'Kontrol Berita & Sync',
            group: 'Konten Tim Kerja',
            icon: <RefreshCw className="size-4 shrink-0" />,
          });
        }
      }
      if (team.code === 'pss') {
        items.push(
          {
            id: 'mod:sektoral-monitoring',
            label: 'Identifikasi & Monitoring PSS',
            group: 'Konten Tim Kerja',
            icon: <ClipboardCheck className="size-4 shrink-0" />,
          },
          {
            id: 'mod:sektoral',
            label: 'Agenda & Modul PSS',
            group: 'Konten Tim Kerja',
            icon: <BookOpen className="size-4 shrink-0" />,
          }
        );
      }
      if (team.code === 'rb') {
        items.push({
          id: 'mod:zi',
          label: 'Bukti Dukung ZI',
          group: 'Konten Tim Kerja',
          icon: <ShieldCheck className="size-4 shrink-0" />,
        });
      }
      if (team.code === 'produksi') {
        items.push(
          {
            id: 'mod:produksi',
            label: 'Pilar & Survei Produksi',
            group: 'Konten Tim Kerja',
            icon: <Factory className="size-4 shrink-0" />,
          },
          {
            id: 'mod:slides-produksi',
            label: 'Galeri Foto Produksi',
            group: 'Konten Tim Kerja',
            icon: <PhotoIcon className="size-4 shrink-0" />,
          }
        );
      }
      if (team.code === 'lapangan') {
        items.push({
          id: 'mod:partners',
          label: 'Mitra Lapangan',
          group: 'Konten Tim Kerja',
          icon: <Users className="size-4 shrink-0" />,
        });
      }
      if (team.code === 'distribusi') {
        items.push({
          id: 'mod:slides-distribusi',
          label: 'Slide Distribusi & Inflasi',
          group: 'Konten Tim Kerja',
          icon: <PhotoIcon className="size-4 shrink-0" />,
        });
      }
      if (team.code === 'humas') {
        items.push({
          id: 'mod:slides-potret',
          label: 'Slide Potret Statistik',
          group: 'Konten Tim Kerja',
          icon: <PhotoIcon className="size-4 shrink-0" />,
        });
      }
    }

    return items;
  }, [isSuperAdmin, isHead, adminTeams]);

  const defaultTab = navItems[0]?.id ?? 'overview';

  const [activeTab, setActiveTab] = useState<string>(() => {
    if (intendedPath) {
      const fromIntent = pathToAdminTab(intendedPath);
      if (fromIntent && navItems.some((n) => n.id === fromIntent)) return fromIntent;
    }
    if (typeof window !== 'undefined') {
      const fromUrl = pathToAdminTab(window.location.pathname);
      if (fromUrl && navItems.some((n) => n.id === fromUrl)) return fromUrl;
    }
    try {
      const saved = localStorage.getItem('smofbar:admin_tab');
      if (saved && navItems.some((n) => n.id === saved)) return saved;
    } catch {
      // abaikan
    }
    return defaultTab;
  });

  const isPopStateRef = useRef(false);

  useEffect(() => {
    const validTab = navItems.some((n) => n.id === activeTab) ? activeTab : defaultTab;
    if (validTab !== activeTab) {
      setActiveTab(validTab);
      return;
    }
    const label = navItems.find((n) => n.id === validTab)?.label || 'Dashboard';
    document.title = `${label} · Admin SMOFBAR BPS Bangka Barat`;
    if (isPopStateRef.current) {
      isPopStateRef.current = false;
      return;
    }
    const targetPath = adminTabToPath(validTab);
    if (normalizePathname(window.location.pathname) !== targetPath) {
      pushUrl(targetPath, true);
    }
  }, [activeTab, defaultTab, navItems]);

  useEffect(() => {
    const onPopState = () => {
      const fromUrl = pathToAdminTab(window.location.pathname);
      if (fromUrl && navItems.some((n) => n.id === fromUrl)) {
        isPopStateRef.current = true;
        setActiveTab(fromUrl);
        try {
          localStorage.setItem('smofbar:admin_tab', fromUrl);
        } catch {
          // abaikan
        }
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [navItems]);

  const [feedback, setFeedback] = useState<string | null>(null);
  const [actionErr, setActionErr] = useState<string | null>(null);
  const [confirmState, setConfirmState] = useState<{
    open: boolean;
    title: string;
    description: string;
    confirmLabel: string;
    loading?: boolean;
    onConfirm: () => Promise<void>;
  } | null>(null);

  // Pagination states (Super Admin)
  const [importsPage, setImportsPage] = useState(1);
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [previewBatchId, setPreviewBatchId] = useState<number | null>(null);

  const previewBatchRes = useApiQuery<{
    data: ApiImportBatch & {
      updated_count?: number;
      missing_count?: number;
      errors?: { row?: number; field?: string; message?: string }[] | Record<string, unknown>[];
      missing?: { nip?: string; name?: string }[] | string[];
    };
  }>(previewBatchId ? `/api/admin/imports/${previewBatchId}` : null);

  // Super Admin Queries (for KPI cards & tabs)
  const usersRes = useApiQuery<PaginatedResponse<ApiAdminUser>>(
    isSuperAdmin ? '/api/admin/users?per_page=1' : null
  );
  const importsRes = useApiQuery<PaginatedResponse<ApiImportBatch>>(
    isSuperAdmin && activeTab === 'imports' ? `/api/admin/imports?page=${importsPage}` : null
  );
  const teamsRes = useApiQuery<{ data: ApiAdminTeam[] }>(
    isSuperAdmin ? '/api/admin/teams' : null
  );
  const logsRes = useApiQuery<PaginatedResponse<ApiActivityLog>>(
    (isSuperAdmin || isHead) && activeTab === 'overview' ? '/api/activity-logs?per_page=100' : null
  );
  const fastestRes = useApiQuery<{ data: ApiFastestCompletion[] }>(
    isHead && !isSuperAdmin && activeTab === 'overview' ? '/api/activities/fastest?limit=8' : null
  );
  const myAssignmentsRes = useApiQuery<ApiActivityMySummary>('/api/activities/my-summary');
  const myActiveAssignments = myAssignmentsRes.data?.active_count ?? 0;

  const getPageMeta = <T,>(res: PaginatedResponse<T> | null, fallbackPage: number) => ({
    currentPage: res?.meta?.current_page ?? res?.current_page ?? fallbackPage,
    lastPage: res?.meta?.last_page ?? res?.last_page ?? 1,
    total: res?.meta?.total ?? res?.total ?? res?.data.length ?? 0,
  });

  const runAction = async (fn: () => Promise<void>, successMsg: string) => {
    setFeedback(null);
    setActionErr(null);
    try {
      await fn();
      setFeedback(successMsg);
    } catch (err) {
      setActionErr(extractErrorMessage(err));
    }
  };

  const requestConfirm = (opts: {
    title: string;
    description: string;
    confirmLabel?: string;
    onConfirm: () => Promise<void> | void;
  }) => {
    setConfirmState({
      open: true,
      title: opts.title,
      description: opts.description,
      confirmLabel: opts.confirmLabel ?? 'Ya, Lanjutkan',
      onConfirm: async () => {
        await opts.onConfirm();
      },
    });
  };

  const handleSelectTab = (id: string) => {
    if (id === activeTab) {
      setMobileNavOpen(false);
      return;
    }
    setActiveTab(id);
    setMobileNavOpen(false);
    setFeedback(null);
    setActionErr(null);
    pushUrl(adminTabToPath(id));
    try {
      localStorage.setItem('smofbar:admin_tab', id);
    } catch {
      // abaikan
    }
  };

  const handleUploadCsv = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!csvFile) return;
    await runAction(async () => {
      const form = new FormData();
      form.append('file', csvFile);
      await api('/api/admin/imports', { method: 'POST', body: form });
      setCsvFile(null);
      importsRes.refetch();
    }, 'CSV berhasil diunggah & dipratinjau.');
  };

  const activeNavMeta = navItems.find((n) => n.id === activeTab);
  const activeTeamForCards = activeTab.startsWith('team:')
    ? adminTeams.find((t) => t.code === activeTab.slice(5))
    : undefined;

  const groupedNav = useMemo(
    () =>
      Object.entries(groupBy(navItems, (item) => item.group)).filter(
        (entry): entry is [string, typeof navItems] => Array.isArray(entry[1])
      ),
    [navItems]
  );

  const userInitials = getInitials(user?.name || 'AD');
  const totalTeamsCount = Math.max(teamsRes.data?.data?.length ?? 0, adminTeams.length, 1);

  const renderSidebarInner = (collapsed: boolean, scope: 'desktop' | 'mobile') => (
    <div className="flex flex-col justify-between h-full">
      <div className="p-3 space-y-4 overflow-y-auto">
        {/* Brand Header */}
        <div className="flex items-center justify-center px-2 py-2">
          <BpsLogoBadge
            className={`${collapsed ? 'h-9' : 'h-12'} w-auto shrink-0 transition-[height] duration-200 ease-out motion-reduce:transition-none`}
          />
        </div>

        {/* Grouped Navigation */}
        <nav className="space-y-4" aria-label="Menu Dashboard">
          {groupedNav.map(([groupLabel, items]) => (
            <div key={groupLabel} className="space-y-0.5">
              {!collapsed && groupLabel !== 'Utama' && (
                <p className="px-2.5 pb-1 text-[12px] font-medium text-[#526075]">
                  {groupLabel}
                </p>
              )}
              {items.map((item) => {
                const active = activeTab === item.id;
                const isTeamItem = item.id.startsWith('team:');
                const teamCode = isTeamItem ? item.id.slice(5, 8).toUpperCase() : null;

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={active ? 'page' : undefined}
                    aria-label={collapsed ? item.label : undefined}
                    title={collapsed ? item.label : undefined}
                    onClick={() => handleSelectTab(item.id)}
                    className={`relative overflow-hidden w-full min-h-11 sm:min-h-9 flex items-center gap-2.5 rounded-[12px] px-3 py-2 text-[13px] transition-colors cursor-pointer ${
                      collapsed ? 'justify-center' : 'justify-between text-left'
                    } ${
                      active
                        ? 'text-[#0A58CA] font-semibold'
                        : 'text-[#334155] font-medium hover:bg-[#E2E8F0] hover:text-[#0F172A]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`admin-sidebar-active-${scope}`}
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        className="absolute inset-0 rounded-[12px] bg-[#E8F3FF] ring-1 ring-[#0B63CE]/15"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2.5 min-w-0">
                      <span className={active ? 'text-[#0A58CA]' : 'text-[#526075]'}>
                        {item.icon}
                      </span>
                      {!collapsed && (
                        <span className="truncate whitespace-nowrap">
                          {isTeamItem ? item.label.replace(/^Card\s+/i, '') : item.label}
                        </span>
                      )}
                    </span>
                    {!collapsed && teamCode && (
                      <span className="relative z-10 font-mono text-[12px] text-[#526075] shrink-0">
                        {teamCode}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      {/* Sidebar Footer (Portal Status Card + User Profile) */}
      <div className="p-3 border-t border-[var(--adm-border)] space-y-2.5">
        {!collapsed && (
          <div className="rounded-[14px] bg-white border border-[#DCE5F0] px-3.5 py-2.5 shadow-xs space-y-1">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-semibold text-[#0F172A]">SMOFBAR 1903</span>
              <span className="text-[#526075] tabular-nums">
                {totalTeamsCount} tim
              </span>
            </div>
            <p className="text-[12px] text-[#526075] tabular-nums">
              {navItems.length} modul · {isSuperAdmin ? 'Admin Super' : isHead ? 'Kepala BPS' : 'Ketua Tim'}
            </p>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 px-1">
          <button
            type="button"
            onClick={() => {
              setProfileTab('profile');
              setProfileOpen(true);
            }}
            title="Edit Profil & Kata Sandi"
            className="flex items-center gap-2.5 min-w-0 text-left rounded-xl p-1 -m-1 hover:bg-[#E2E8F0] transition-colors cursor-pointer"
          >
            <div className="size-8 rounded-full overflow-hidden bg-[#E8F3FF] text-[#0A58CA] font-semibold text-xs flex items-center justify-center shrink-0">
              {user?.avatar_url ? (
                <img
                  src={user.avatar_url}
                  width={32}
                  height={32}
                  alt={user.name}
                  className="size-full object-cover"
                />
              ) : (
                userInitials
              )}
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#0F172A] truncate">{user?.name}</p>
                <p className="text-[12px] text-[#526075] truncate font-mono">
                  {user?.nip || 'Admin'}
                </p>
              </div>
            )}
          </button>
          {!collapsed && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                title="Kembali ke Home Page"
                aria-label="Kembali ke Home Page"
                onClick={() => onNavigate('01')}
                className="size-8 rounded-lg text-[var(--adm-muted)] hover:text-[var(--adm-ink)] hover:bg-[var(--adm-hover)] flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                title="Keluar"
                aria-label="Keluar dari SMOFBAR"
                onClick={() =>
                  requestConfirm({
                    title: 'Keluar dari SMOFBAR?',
                    description: `Sesi aktif akun ${user?.name || 'Anda'} akan diakhiri.`,
                    confirmLabel: 'Ya, Keluar',
                    onConfirm: async () => {
                      await logout();
                    },
                  })
                }
                className="size-8 rounded-lg text-[var(--adm-muted)] hover:text-red-500 hover:bg-red-500/10 flex items-center justify-center transition-colors"
              >
                <LogOut className="size-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="admin-shell min-h-[100dvh] bg-[#F4F7FB] flex text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-xl focus:bg-[#0B63CE] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Lewati ke konten utama
      </a>

      <aside
        className={`hidden lg:flex flex-col shrink-0 sticky top-0 h-[100dvh] overflow-hidden transition-[width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          sidebarCollapsed ? 'w-[68px]' : 'w-[252px]'
        }`}
      >
        {renderSidebarInner(sidebarCollapsed, 'desktop')}
      </aside>

      <Sheet
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        side="left"
        title="Navigasi Admin"
        bodyClassName="p-0"
        className="bg-[#F4F7FB]"
      >
        {renderSidebarInner(false, 'mobile')}
      </Sheet>

      <div className="flex-1 min-w-0 flex flex-col bg-white border-l border-[#DCE5F0] min-h-[100dvh] overflow-x-clip">
          <header className="sticky top-0 z-30 h-14 border-b border-[#DCE5F0] bg-white px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                aria-label="Buka atau tutup menu navigasi"
                aria-expanded={mobileNavOpen}
                onClick={() => {
                  if (window.innerWidth < 1024) {
                    setMobileNavOpen(true);
                  } else {
                    setSidebarCollapsed((v) => !v);
                  }
                }}
                className="min-h-11 lg:min-h-9 min-w-11 lg:min-w-9 px-2.5 lg:px-0 rounded-full text-[#334155] hover:text-[#0F172A] hover:bg-[#F4F7FB] flex items-center justify-center gap-1.5 transition-colors shrink-0 cursor-pointer"
              >
                <PanelLeft className="size-4" aria-hidden="true" />
                <span className="text-[12.5px] font-semibold lg:hidden">Menu</span>
              </button>
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] min-w-0">
                <span className="font-semibold text-[#0F172A] truncate">
                  {activeNavMeta?.label || 'Dashboard'}
                </span>
                {activeNavMeta?.group && activeNavMeta.group !== 'Utama' && (
                  <>
                    <ChevronRight className="size-3.5 text-[#526075] hidden sm:inline shrink-0" aria-hidden="true" />
                    <span className="text-[#526075] hidden sm:inline truncate">
                      {activeNavMeta.group}
                    </span>
                  </>
                )}
              </nav>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('01')}
                className="hidden sm:inline-flex btn-white min-h-9 h-9 px-3.5 rounded-full text-[12.5px] gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                <span>Home Page</span>
              </button>

              {isSuperAdmin && (
                <button
                  type="button"
                  aria-label="Kelola pengguna"
                  onClick={() => handleSelectTab('users')}
                  className="btn-brand min-h-11 sm:min-h-9 h-11 sm:h-9 px-3.5 sm:px-4 rounded-full text-[12.5px]"
                >
                  <Plus className="size-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Pengguna</span>
                </button>
              )}

              {user && (
                <UserAvatarMenu
                  user={user}
                  variant="admin"
                  onNavigate={onNavigate}
                  onOpenProfile={(tab) => {
                    setProfileTab(tab);
                    setProfileOpen(true);
                  }}
                  onRequestLogout={() =>
                    requestConfirm({
                      title: 'Keluar dari SMOFBAR?',
                      description: `Sesi aktif akun ${user.name || 'Anda'} akan diakhiri.`,
                      confirmLabel: 'Ya, Keluar',
                      onConfirm: async () => {
                        await logout();
                      },
                    })
                  }
                />
              )}
            </div>
          </header>

          <AnimatePresence mode="wait" initial={false}>
            <motion.main
              id="main-content"
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="p-5 sm:p-6 lg:p-8 w-full space-y-6"
            >
            {activeTab !== 'overview' && (
              <div className="space-y-0.5">
                <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
                  {activeNavMeta?.label || 'Panel Admin'}
                </h1>
              </div>
            )}
            {myActiveAssignments > 0 && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl bg-[#E8F3FF]/75 border border-[#0B63CE]/30 px-4 py-3.5 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <LiquidGlassIcon tone="brand" size="sm">
                    <BellAlert className="size-4.5" aria-hidden="true" />
                  </LiquidGlassIcon>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-semibold text-[#1C1C1C]">
                      Anda memiliki {myActiveAssignments} penugasan aktif dari Kepala BPS
                    </p>
                    <p className="text-[12px] text-[#3D3D3D] truncate">
                      {myAssignmentsRes.data?.items?.[0]?.title
                        ? `Terbaru: ${myAssignmentsRes.data.items[0].title}`
                        : 'Buka halaman Aktivitas untuk melihat detail dan memperbarui progres.'}
                    </p>
                  </div>
                </div>
                <Button size="sm" onClick={() => onNavigate('15')} className="shrink-0">
                  Buka Aktivitas
                </Button>
              </div>
            )}

            {activeTab === 'overview' && (
              <DashboardOverviewPanel
                userName={user?.name || 'Pengguna'}
                userNip={user?.nip}
                isSuperAdmin={isSuperAdmin}
                isHead={isHead}
                usersTotal={getPageMeta(usersRes.data, 1).total}
                teams={teamsRes.data?.data ?? []}
                adminTeams={adminTeams}
                logs={logsRes.data?.data ?? []}
                logsTotal={getPageMeta(logsRes.data, 1).total}
                fastestCompletions={fastestRes.data?.data ?? []}
                navItems={navItems}
                onSelectTab={handleSelectTab}
                onNavigate={onNavigate}
              />
            )}

          {isSuperAdmin && activeTab === 'users' && (
            <SuperAdminUsersPanel
              teams={teamsRes.data?.data ?? []}
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
                usersRes.refetch();
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isSuperAdmin && activeTab === 'imports' && (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Impor Pegawai (CSV 2 Tahap)</CardTitle>
                  <CardDescription>
                    Header wajib: <code>nip,nama,email,jabatan,golongan,status,tim,telepon</code>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleUploadCsv} className="flex flex-wrap items-center gap-3">
                    <Input
                      type="file"
                      accept=".csv,text/csv"
                      onChange={(e) => setCsvFile(e.target.files?.[0] || null)}
                      className="max-w-xs"
                    />
                    <Button type="submit" disabled={!csvFile}>
                      <Upload className="size-4" />
                      <span>Unggah &amp; Pratinjau</span>
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Riwayat Batch Impor</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>File</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Ringkasan</TableHead>
                        <TableHead className="text-right">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {importsRes.error ? (
                        <TableRow>
                          <TableCell colSpan={4} className="p-4">
                            <ApiErrorCard message={importsRes.error} onRetry={importsRes.refetch} />
                          </TableCell>
                        </TableRow>
                      ) : (importsRes.data?.data ?? []).length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={4} className="py-8 text-center text-xs text-[#526075]">
                            Belum ada riwayat batch impor CSV.
                          </TableCell>
                        </TableRow>
                      ) : (
                        (importsRes.data?.data ?? []).map((b) => (
                        <TableRow key={b.id}>
                          <TableCell className="font-medium">{b.filename}</TableCell>
                          <TableCell>
                            <StatusBadge status={b.status === 'applied' ? 'completed' : 'draft'}>
                              {b.status}
                            </StatusBadge>
                          </TableCell>
                          <TableCell className="font-mono text-xs">
                            {b.total_rows} baris • +{b.new_count} baru • {b.error_count} error
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="inline-flex flex-wrap justify-end gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setPreviewBatchId(b.id)}
                              >
                                <Eye className="size-3.5" />
                                <span>Detail</span>
                              </Button>
                              {b.status === 'previewed' && b.error_count === 0 && (
                                <Button
                                  size="sm"
                                  onClick={() =>
                                    runAction(async () => {
                                      await api(`/api/admin/imports/${b.id}/apply`, { method: 'POST' });
                                      importsRes.refetch();
                                    }, 'Batch CSV berhasil diterapkan.')
                                  }
                                >
                                  Terapkan
                                </Button>
                              )}
                              {b.has_credentials && (
                                <a
                                  href={`${API_BASE_URL}/api/admin/imports/${b.id}/credentials`}
                                  className="btn-brand gap-1.5 min-h-11 sm:min-h-9 px-3.5 text-xs"
                                >
                                  <Download className="size-3.5" />
                                  <span>Unduh Kredensial (1x)</span>
                                </a>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                      )}
                    </TableBody>
                  </Table>
                  <PaginationBar
                    {...getPageMeta(importsRes.data, importsPage)}
                    onPageChange={setImportsPage}
                  />
                </CardContent>
              </Card>
            </div>
          )}

          {isSuperAdmin && activeTab === 'teams' && (
            <SuperAdminTeamsPanel
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
              onTeamsChanged={() => teamsRes.refetch()}
            />
          )}

          {isSuperAdmin && activeTab === 'pages' && (
            <SuperAdminPagesPanel
              teams={teamsRes.data?.data ?? []}
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isSuperAdmin && activeTab === 'innovations' && (
            <SuperAdminInnovationsPanel
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isSuperAdmin && activeTab === 'home-matriks' && (
            <SuperAdminHomeMatriksPanel
              teams={teamsRes.data?.data ?? []}
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isSuperAdmin && activeTab === 'home-struktur' && (
            <AdminSlidesPanel
              key="slides-home-struktur"
              allowedContexts={['struktur_tim']}
              title="Bagan Struktur Tim Kerja (Home)"
              description="Unggah atau perbarui gambar bagan Struktur Tim Kerja BPS Kabupaten Bangka Barat yang tampil di halaman Beranda."
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isSuperAdmin && activeTab === 'slides' && (
            <SuperAdminPotretHomePanel
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {(isHead || isSuperAdmin) && activeTab === 'activities' && (
            <AdminActivitiesPanel
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {(isSuperAdmin || isHead) && activeTab === 'evaluations' && (
            <AdminEvaluationsPanel
              readOnly={isHead && !isSuperAdmin}
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isSuperAdmin && activeTab === 'logs' && <ActivityLogsPanel />}
          {(isHead || isSuperAdmin) && activeTab === 'progress' && <HeadProgressPanel />}

          {(isTeamAdmin('nerwilis') || isTeamAdmin('sosial')) && activeTab === 'mod:news-sync' && (
            <SuperAdminNewsSyncPanel
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('sdm') && activeTab === 'mod:hr' && (
            <AdminHrPanel
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('evaluasi') && activeTab === 'mod:evaluations' && (
            <AdminEvaluationsPanel
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('produksi') && activeTab === 'mod:slides-produksi' && (
            <AdminSlidesPanel
              key="slides-produksi"
              allowedContexts={['produksi_hayati', 'produksi_mineral', 'produksi_industri']}
              title="Galeri Foto Pilar & Kegiatan Produksi"
              description="Kelola foto dokumentasi pada 3 pilar Statistik Produksi (Hayati, Mineral/Konstruksi, dan Industri)."
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('distribusi') && activeTab === 'mod:slides-distribusi' && (
            <AdminSlidesPanel
              key="slides-distribusi"
              allowedContexts={['distribusi_dokumentasi', 'distribusi_inflasi']}
              title="Slide Dokumentasi & Inflasi Distribusi"
              description="Kelola slide foto Dokumentasi Kegiatan Distribusi dan Indikator Inflasi."
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('sosial') && activeTab === 'mod:sosial-monitoring' && (
            <AdminSocialSurveyPanel
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('sosial') && activeTab === 'mod:slides-sosial' && (
            <AdminSlidesPanel
              key="slides-sosial"
              allowedContexts={['sosial_dokumentasi']}
              title="Galeri Foto Dokumentasi Statistik Sosial"
              description="Kelola foto dokumentasi kegiatan Sakernas, Susenas, Podes, dan SP2020 pada halaman Statistik Sosial."
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('humas') && activeTab === 'mod:slides-potret' && (
            <AdminSlidesPanel
              key="slides-potret"
              allowedContexts={['potret']}
              title="Slide Potret Statistik (Home)"
              description="Kelola foto slide untuk carousel Potret Statistik pada halaman Beranda."
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {activeTeamForCards && (
            <TeamCardsCrudPanel
              key={activeTeamForCards.code}
              team={activeTeamForCards}
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('nerwilis') && activeTab === 'mod:news' && (
            <NerwilisNewsCrudCard
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('sosial') && activeTab === 'mod:news-sosial' && (
            <NerwilisNewsCrudCard
              variant="sosial"
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('pss') && activeTab === 'mod:sektoral-monitoring' && (
            <SektoralMonitoringSection
              mode="admin"
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('pss') && activeTab === 'mod:sektoral' && (
            <SektoralCrudCard
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('rb') && activeTab === 'mod:zi' && (
            <ZiEvidencesCrudCard
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('produksi') && activeTab === 'mod:produksi' && (
            <ProductionSurveysCrudCard
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}

          {isTeamAdmin('lapangan') && activeTab === 'mod:partners' && (
            <PartnersCrudCard
              onNotify={(msg) => {
                setActionErr(null);
                setFeedback(msg);
              }}
              onError={(msg) => {
                setFeedback(null);
                setActionErr(msg);
              }}
              onRequestConfirm={requestConfirm}
            />
          )}
          </motion.main>
          </AnimatePresence>
      </div>

      <Sheet
        open={previewBatchId !== null}
        onClose={() => setPreviewBatchId(null)}
        title={`Detail Batch CSV${previewBatchRes.data?.data?.filename ? `: ${previewBatchRes.data.data.filename}` : ''}`}
        description="Pratinjau ringkasan baris, daftar error validasi, dan pegawai yang tidak tercantum di CSV."
      >
        {previewBatchRes.loading ? (
          <BatchPreviewSkeleton />
        ) : previewBatchRes.error ? (
          <ApiErrorCard message={previewBatchRes.error} onRetry={previewBatchRes.refetch} />
        ) : previewBatchRes.data?.data ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div className="rounded-xl bg-[#F5F5F5] p-3 text-center">
                <p className="text-[11px] text-[#6B6B6B]">Total Baris</p>
                <p className="font-bold text-lg tabular-nums">{previewBatchRes.data.data.total_rows}</p>
              </div>
              <div className="rounded-xl bg-[#E8F3FF] p-3 text-center">
                <p className="text-[11px] text-[#0A58CA]">Baru</p>
                <p className="font-bold text-lg tabular-nums text-[#0A58CA]">
                  +{previewBatchRes.data.data.new_count}
                </p>
              </div>
              <div className="rounded-xl bg-[#F5F5F5] p-3 text-center">
                <p className="text-[11px] text-[#6B6B6B]">Diperbarui</p>
                <p className="font-bold text-lg tabular-nums">
                  {previewBatchRes.data.data.updated_count ?? 0}
                </p>
              </div>
              <div className="rounded-xl bg-[#FDE8E8] p-3 text-center">
                <p className="text-[11px] text-[#B91C1C]">Error</p>
                <p className="font-bold text-lg tabular-nums text-[#B91C1C]">
                  {previewBatchRes.data.data.error_count}
                </p>
              </div>
            </div>

            {Array.isArray(previewBatchRes.data.data.errors) &&
            previewBatchRes.data.data.errors.length > 0 ? (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#B91C1C]">
                  Rincian Error ({previewBatchRes.data.data.errors.length})
                </p>
                <div className="max-h-60 overflow-y-auto space-y-1.5">
                  {previewBatchRes.data.data.errors.map((err, i) => (
                    <div
                      key={i}
                      className="rounded-xl bg-[#FDE8E8]/60 border border-[#B91C1C]/20 px-3 py-2 text-xs text-[#1C1C1C]"
                    >
                      {typeof err === 'object' && err !== null ? (
                        <span className="font-mono">
                          {('row' in err && err.row ? `Baris ${err.row}: ` : '') +
                            ('message' in err && err.message
                              ? String(err.message)
                              : JSON.stringify(err))}
                        </span>
                      ) : (
                        <span>{String(err)}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-[#D6F5DC] px-4 py-3 text-xs font-medium text-[#166534]">
                Tidak ada error validasi. Batch siap diterapkan.
              </div>
            )}

            {Array.isArray(previewBatchRes.data.data.missing) &&
              previewBatchRes.data.data.missing.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#3D3D3D]">
                    Tidak Ada di CSV ({previewBatchRes.data.data.missing.length})
                  </p>
                  <div className="max-h-40 overflow-y-auto space-y-1">
                    {previewBatchRes.data.data.missing.map((m, i) => (
                      <div
                        key={i}
                        className="rounded-lg bg-[#F5F5F5] px-3 py-1.5 text-xs font-mono text-[#3D3D3D]"
                      >
                        {typeof m === 'string'
                          ? m
                          : `${m.nip || '-'} · ${m.name || '-'}`}
                      </div>
                    ))}
                  </div>
                </div>
              )}

            {previewBatchRes.data.data.status === 'previewed' &&
              previewBatchRes.data.data.error_count === 0 && (
                <div className="flex justify-end pt-3 border-t border-[#E6E6E6]">
                  <Button
                    onClick={() =>
                      runAction(async () => {
                        await api(`/api/admin/imports/${previewBatchRes.data!.data.id}/apply`, {
                          method: 'POST',
                        });
                        setPreviewBatchId(null);
                        importsRes.refetch();
                      }, 'Batch CSV berhasil diterapkan.')
                    }
                  >
                    Terapkan Batch Ini
                  </Button>
                </div>
              )}
          </div>
        ) : (
          <p className="text-xs text-[#6B6B6B] py-4">Data batch tidak ditemukan.</p>
        )}
      </Sheet>

      <FloatingToast
        message={actionErr ?? feedback}
        variant={actionErr ? 'destructive' : 'success'}
        onClose={() => {
          setActionErr(null);
          setFeedback(null);
        }}
      />

      <ProfileModal
        open={profileOpen}
        initialTab={profileTab}
        onClose={() => setProfileOpen(false)}
      />

      <ConfirmDialog
        open={Boolean(confirmState?.open)}
        title={confirmState?.title ?? ''}
        description={confirmState?.description ?? ''}
        confirmLabel={confirmState?.confirmLabel ?? 'Ya, Lanjutkan'}
        loading={Boolean(confirmState?.loading)}
        onCancel={() => setConfirmState(null)}
        onConfirm={async () => {
          if (!confirmState) return;
          setConfirmState((prev) => (prev ? { ...prev, loading: true } : null));
          try {
            await confirmState.onConfirm();
          } catch (err) {
            setActionErr(extractErrorMessage(err));
          } finally {
            setConfirmState(null);
          }
        }}
      />
    </div>
  );
}
