import React from 'react';
import { Skeleton } from '../ui/skeleton';

/** Shell skeleton ringan saat memeriksa sesi auth awal di App.tsx */
export function AppShellSkeleton() {
  return (
    <div
      className="min-h-screen bg-[#F5F5F5] flex flex-col"
      role="status"
      aria-label="Memuat portal SMOFBAR"
    >
      <div className="w-full border-b border-[#E6E6E6] bg-white/90">
        <div className="container-smofbar h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Skeleton className="size-9 rounded-xl" />
            <Skeleton className="h-4 w-32" />
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Skeleton className="h-8 w-20 rounded-full" />
            <Skeleton className="h-8 w-24 rounded-full" />
            <Skeleton className="h-8 w-20 rounded-full" />
          </div>
          <Skeleton className="h-9 w-24 rounded-xl" />
        </div>
      </div>

      <div className="container-smofbar py-12 flex flex-col gap-8">
        <div className="space-y-3 max-w-2xl">
          <Skeleton className="h-5 w-40 rounded-full" />
          <Skeleton className="h-10 w-full max-w-xl" />
          <Skeleton className="h-4 w-4/5" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[0, 1, 2].map((i) => (
            <div key={i} className="card flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <Skeleton className="size-11 rounded-2xl" />
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
              <Skeleton className="h-5 w-2/3" />
              <div className="space-y-2">
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-4/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Grid kartu tautan (Subbagian Umum, Sosial, Nerwilis, SDM, PSS, RB, TeamCardsCrud) */
export function CardGridSkeleton({
  count = 4,
  cols = 2,
  pills = 3,
}: {
  count?: number;
  cols?: 1 | 2 | 3;
  pills?: number;
}) {
  const gridCls =
    cols === 3
      ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      : cols === 1
      ? 'grid-cols-1'
      : 'grid-cols-1 lg:grid-cols-2';

  return (
    <div
      className={`grid ${gridCls} gap-6 w-full`}
      role="status"
      aria-label="Memuat kartu konten"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <Skeleton className="h-3.5 w-32" />
            <Skeleton className="h-6 w-20 rounded-full" />
          </div>
          <Skeleton className="h-6 w-3/4" />
          <div className="flex flex-wrap gap-2.5 pt-2">
            {Array.from({ length: pills }).map((__, p) => (
              <Skeleton key={p} className="h-10 w-32 rounded-xl" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Skeleton tabel mandiri (ActivityLogs, Users, Pages, Employees, Partners) */
export function TableSkeleton({
  rows = 5,
  cols = 5,
}: {
  rows?: number;
  cols?: number;
}) {
  return (
    <div
      className="w-full overflow-hidden rounded-2xl border border-[#E6E6E6] bg-white"
      role="status"
      aria-label="Memuat tabel data"
    >
      <div className="bg-[#F5F5F5] px-4 py-3 flex items-center gap-4 border-b border-[#E6E6E6]">
        {Array.from({ length: cols }).map((_, c) => (
          <Skeleton key={c} className="h-3 flex-1 max-w-[140px]" />
        ))}
      </div>
      <div className="divide-y divide-[#E6E6E6]">
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="px-4 py-3.5 flex items-center gap-4">
            {Array.from({ length: cols }).map((__, c) => (
              <Skeleton
                key={c}
                className={`h-4 flex-1 ${c === 0 ? 'max-w-[160px]' : c === cols - 1 ? 'max-w-[90px]' : ''}`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Skeleton baris <tr> untuk tabel yang sudah punya <thead> sendiri */
export function TableRowsSkeleton({
  rows = 5,
  cols = 5,
}: {
  rows?: number;
  cols?: number;
}) {
  return (
    <>
      {Array.from({ length: rows }).map((_, r) => (
        <tr key={r} className="border-b border-[#E6E6E6]">
          {Array.from({ length: cols }).map((__, c) => (
            <td key={c} className="px-4 py-3.5">
              <Skeleton
                className={`h-4 ${c === 0 ? 'w-32' : c === cols - 1 ? 'w-20' : 'w-full max-w-[180px]'}`}
              />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

/** Skeleton grid berita Nerwilis (Home & NerwilisPage) */
export function NewsGridSkeleton({ compact = false }: { compact?: boolean }) {
  const count = compact ? 3 : 6;
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full"
      role="status"
      aria-label="Memuat berita ekonomi"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card flex flex-col gap-3.5 p-5">
          <div className="flex items-center justify-between gap-2">
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton className="h-3.5 w-20" />
          </div>
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-4/5" />
          <div className="space-y-2 pt-1">
            <Skeleton className="h-3.5 w-full" />
            <Skeleton className="h-3.5 w-3/4" />
          </div>
          <div className="mt-auto pt-2 flex items-center justify-between">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-8 w-20 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Skeleton grid slide 16:9 (AdminSlidesPanel) */
export function SlideGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
      role="status"
      aria-label="Memuat daftar slide"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-[20px] bg-[#F5F5F5] overflow-hidden ring-1 ring-black/5 flex flex-col"
        >
          <Skeleton className="aspect-[16/9] w-full rounded-none" />
          <div className="p-4 space-y-2.5">
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3.5 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Skeleton 3 kartu penghargaan (Pegawai Teladan di Manajemen SDM) */
export function AwardCardsSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full"
      role="status"
      aria-label="Memuat pegawai teladan"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-[20px] bg-[#F5F5F5] p-5 space-y-3 ring-1 ring-black/5">
          <div className="flex items-center justify-between">
            <Skeleton className="h-5 w-20 rounded-full" />
            <Skeleton className="h-4 w-12" />
          </div>
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-3.5 w-1/2" />
        </div>
      ))}
    </div>
  );
}

/** Skeleton periode & kuesioner evaluasi (AnalisisEvaluasiPage) */
export function EvaluationFormSkeleton() {
  return (
    <div className="card space-y-5 w-full" role="status" aria-label="Memuat periode evaluasi">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-2">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-6 w-64" />
        </div>
        <Skeleton className="h-9 w-28 rounded-xl" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-2xl bg-[#F5F5F5] p-4 space-y-2">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-7 w-16" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Skeleton pratinjau batch CSV (AdminDashboardPage drawer) */
export function BatchPreviewSkeleton() {
  return (
    <div className="space-y-4 py-2" role="status" aria-label="Memuat rincian batch">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="rounded-xl bg-[#F5F5F5] p-3 flex flex-col items-center gap-2">
            <Skeleton className="h-3 w-14" />
            <Skeleton className="h-6 w-10" />
          </div>
        ))}
      </div>
      <Skeleton className="h-12 w-full rounded-xl" />
      <Skeleton className="h-24 w-full rounded-xl" />
    </div>
  );
}

/** Skeleton daftar ringkas untuk drawer anggota tim */
export function ListItemsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="space-y-2 py-2" role="status" aria-label="Memuat daftar">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-xl bg-[#F5F5F5] px-3.5 py-3 flex items-center justify-between gap-3"
        >
          <div className="space-y-1.5 flex-1">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-3 w-28" />
          </div>
          <Skeleton className="h-7 w-20 rounded-lg" />
        </div>
      ))}
    </div>
  );
}
