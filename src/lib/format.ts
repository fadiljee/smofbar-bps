const shortDateFormatter = new Intl.DateTimeFormat('id-ID', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

const longDateFormatter = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const dateTimeFormatter = new Intl.DateTimeFormat('id-ID', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

const numberFormatter = new Intl.NumberFormat('id-ID');

const percentFormatterCache = new Map<number, Intl.NumberFormat>();

function getPercentFormatter(decimals: number): Intl.NumberFormat {
  let fmt = percentFormatterCache.get(decimals);
  if (!fmt) {
    fmt = new Intl.NumberFormat('id-ID', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    percentFormatterCache.set(decimals, fmt);
  }
  return fmt;
}

export function getLocalIsoDate(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseDateSafe(input?: string | Date | null): Date | null {
  if (!input) return null;
  if (input instanceof Date) {
    return Number.isNaN(input.getTime()) ? null : input;
  }
  const raw = String(input).trim();
  if (!raw) return null;
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
  if (dateOnly) {
    const [, y, m, d] = dateOnly;
    const local = new Date(Number(y), Number(m) - 1, Number(d));
    return Number.isNaN(local.getTime()) ? null : local;
  }
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function formatShortDateId(input?: string | Date | null, fallback = '-'): string {
  const d = parseDateSafe(input);
  return d ? shortDateFormatter.format(d) : fallback;
}

export function formatDateId(input?: string | Date | null, fallback = '-'): string {
  const d = parseDateSafe(input);
  return d ? longDateFormatter.format(d) : fallback;
}

export function formatDateTimeId(input?: string | Date | null, fallback = '-'): string {
  const d = parseDateSafe(input);
  return d ? dateTimeFormatter.format(d) : fallback;
}

export function formatNumberId(value: number | null | undefined, fallback = '0'): string {
  if (value === null || value === undefined || Number.isNaN(value)) return fallback;
  return numberFormatter.format(value);
}

export function formatPercentId(value: number | null | undefined, decimals = 1): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return `${getPercentFormatter(decimals).format(0)}%`;
  }
  return `${getPercentFormatter(decimals).format(value)}%`;
}

export function formatDuration(seconds: number | null | undefined): string {
  if (!seconds || seconds <= 0) return '-';
  if (seconds < 60) return `${Math.round(seconds)} dtk`;
  const mins = Math.floor(seconds / 60);
  if (mins < 60) return `${mins} mnt`;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  if (hrs < 24) return remMins > 0 ? `${hrs} jam ${remMins} mnt` : `${hrs} jam`;
  const days = Math.floor(hrs / 24);
  const remHrs = hrs % 24;
  return remHrs > 0 ? `${days} hari ${remHrs} jam` : `${days} hari`;
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1).replace('.', ',')} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2).replace('.', ',')} MB`;
}

export function getInitials(name?: string | null, maxLen = 2): string {
  if (!name) return 'U';
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'U';
  return parts
    .slice(0, maxLen)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}
