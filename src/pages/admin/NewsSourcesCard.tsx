import React, { useEffect, useState } from 'react';
import {
  Globe,
  SquarePen as Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import { ApiErrorCard } from '../../components/common/ApiStateFeedback';
import { TableRowsSkeleton } from '../../components/common/PageSkeletons';
import { Badge, StatusBadge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Dialog } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { SelectField } from '../../components/ui/select';
import { Switch } from '../../components/ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { useApiQuery } from '../../hooks';
import { api, extractErrorMessage } from '../../lib/api';
import { formatDateTimeId } from '../../lib/format';

type SourceType = 'rss' | 'portal' | 'social';

interface NewsSourceRow {
  id: number;
  name: string;
  url: string;
  type: SourceType;
  is_active: boolean;
  last_fetched_at: string | null;
  last_status: string | null;
  last_error: string | null;
  last_items_count: number;
}

interface NewsSourcesCardProps {
  syncVersion?: number;
  onNotify: (msg: string) => void;
  onError: (msg: string) => void;
  onRequestConfirm?: (opts: {
    title: string;
    description: string;
    confirmLabel?: string;
    onConfirm: () => Promise<void> | void;
  }) => void;
}

export function NewsSourcesCard({
  syncVersion = 0,
  onNotify,
  onError,
  onRequestConfirm,
}: NewsSourcesCardProps) {
  const sourcesRes = useApiQuery<{ data: NewsSourceRow[] }>('/api/nerwilis/news-sources');
  const rows = sourcesRes.data?.data ?? [];

  useEffect(() => {
    if (syncVersion > 0) {
      sourcesRes.refetch();
    }
  }, [syncVersion]);

  const [modal, setModal] = useState<{ mode: 'create' } | { mode: 'edit'; item: NewsSourceRow } | null>(null);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [type, setType] = useState<SourceType>('portal');
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setName('');
    setUrl('');
    setType('portal');
    setIsActive(true);
    setModal({ mode: 'create' });
  };

  const openEdit = (item: NewsSourceRow) => {
    setName(item.name);
    setUrl(item.url);
    setType(item.type);
    setIsActive(item.is_active);
    setModal({ mode: 'edit', item });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!modal) return;
    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        url: url.trim(),
        type,
        is_active: isActive,
      };
      if (modal.mode === 'create') {
        await api('/api/nerwilis/news-sources', { method: 'POST', body: JSON.stringify(payload) });
        onNotify(`Sumber "${payload.name}" ditambahkan ke daftar scraping.`);
      } else {
        await api(`/api/nerwilis/news-sources/${modal.item.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        onNotify(`Sumber "${payload.name}" diperbarui.`);
      }
      setModal(null);
      sourcesRes.refetch();
    } catch (err) {
      onError(extractErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (item: NewsSourceRow) => {
    try {
      await api(`/api/nerwilis/news-sources/${item.id}`, {
        method: 'PUT',
        body: JSON.stringify({ is_active: !item.is_active }),
      });
      onNotify(`Sumber "${item.name}" ${!item.is_active ? 'diaktifkan' : 'dinonaktifkan'}.`);
      sourcesRes.refetch();
    } catch (err) {
      onError(extractErrorMessage(err));
    }
  };

  const handleDelete = (item: NewsSourceRow) => {
    const runDelete = async () => {
      try {
        await api(`/api/nerwilis/news-sources/${item.id}`, { method: 'DELETE' });
        onNotify(`Sumber "${item.name}" dihapus.`);
        sourcesRes.refetch();
      } catch (err) {
        onError(extractErrorMessage(err));
      }
    };

    if (onRequestConfirm) {
      onRequestConfirm({
        title: `Hapus sumber "${item.name}"?`,
        description: 'Link ini akan dihapus dari daftar scraping berita Nerwilis.',
        confirmLabel: 'Hapus',
        onConfirm: runDelete,
      });
    } else {
      void runDelete();
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Globe className="size-4 text-[#0A58CA]" aria-hidden="true" />
            Sumber Link Scraping Berita
          </CardTitle>
          <CardDescription>
            Tambahkan URL portal berita, RSS feed, atau akun sosmed publik. Semua sumber aktif ikut di-scrape saat sinkronisasi.
          </CardDescription>
        </div>
        <Button size="sm" onClick={openCreate} className="gap-1.5">
          <Plus className="size-4" aria-hidden="true" />
          Tambah Link Sumber
        </Button>
      </CardHeader>

      <CardContent>
        {sourcesRes.error && !sourcesRes.loading ? (
          <ApiErrorCard message={sourcesRes.error} onRetry={sourcesRes.refetch} />
        ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Sumber</TableHead>
                <TableHead>Jenis</TableHead>
                <TableHead>Status Terakhir</TableHead>
                <TableHead>Aktif</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="font-medium text-[#1C1C1C]">{item.name}</div>
                    <div className="text-xs text-[#526075] truncate max-w-md">{item.url}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="uppercase text-[12px]">
                      {item.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {item.last_status ? (
                      <div className="flex flex-col items-start gap-1">
                        <Badge
                          variant={
                            item.last_status === 'ok'
                              ? 'success'
                              : item.last_status === 'failed'
                              ? 'destructive'
                              : 'secondary'
                          }
                        >
                          {item.last_status} ({item.last_items_count})
                        </Badge>
                        {item.last_fetched_at && (
                          <span className="text-[12px] text-[#526075] tabular-nums">
                            {formatDateTimeId(item.last_fetched_at)}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-xs text-[#526075]">Belum pernah sync</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <button
                      type="button"
                      onClick={() => void handleToggleActive(item)}
                      className="cursor-pointer"
                      aria-label={`Ubah status aktif ${item.name}`}
                    >
                      <StatusBadge status={item.is_active ? 'completed' : 'draft'}>
                        {item.is_active ? 'Aktif' : 'Nonaktif'}
                      </StatusBadge>
                    </button>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Button
                        variant="outline"
                        size="sm"
                        aria-label={`Edit sumber ${item.name}`}
                        onClick={() => openEdit(item)}
                      >
                        <Pencil className="size-3.5" aria-hidden="true" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        aria-label={`Hapus sumber ${item.name}`}
                        onClick={() => void handleDelete(item)}
                      >
                        <Trash2 className="size-3.5 text-[#B91C1C]" aria-hidden="true" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {sourcesRes.loading && <TableRowsSkeleton rows={4} cols={5} />}
              {!sourcesRes.loading && !sourcesRes.error && rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-sm text-[#526075] py-6">
                    Belum ada link sumber scraping.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        )}
      </CardContent>

      <Dialog
        open={modal !== null}
        onClose={() => setModal(null)}
        title={modal?.mode === 'edit' ? `Edit Sumber: ${modal.item.name}` : 'Tambah Link Sumber Scraping'}
        description="Tempel URL portal berita, RSS feed, atau profil sosmed publik. Sistem otomatis mendeteksi feed RSS atau indeks berita publiknya."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label htmlFor="ns-name" className="block text-xs font-medium mb-1">Nama Sumber</label>
            <Input
              id="ns-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="mis. Bangka Pos / Instagram Pemkab Babar"
            />
          </div>

          <div>
            <label htmlFor="ns-url" className="block text-xs font-medium mb-1">URL Portal / RSS / Sosmed</label>
            <Input
              id="ns-url"
              required
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://bangka.tribunnews.com atau https://instagram.com/..."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="ns-type" className="block text-xs font-medium mb-1">Jenis Sumber</label>
              <SelectField
                id="ns-type"
                aria-label="Jenis sumber berita"
                value={type}
                onValueChange={(v) => setType(v as SourceType)}
                className="h-9 text-sm"
                options={[
                  { value: 'portal', label: 'Portal Berita' },
                  { value: 'rss', label: 'RSS / Atom Feed' },
                  { value: 'social', label: 'Sosmed Publik (IG/FB/YT/X)' },
                ]}
              />
            </div>
            <div className="flex items-end">
              <Switch
                checked={isActive}
                onCheckedChange={setIsActive}
                label="Aktif di-scrape"
              />
            </div>
          </div>

          <div className="sticky bottom-0 -mx-6 -mb-5 mt-5 px-6 py-3.5 bg-white/95 border-t border-[#DCE5F0] flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setModal(null)}>
              Batal
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Sumber'}
            </Button>
          </div>
        </form>
      </Dialog>
    </Card>
  );
}
