import React, { useEffect, useState } from 'react';
import {
  GlobeAltIcon as Globe,
  PencilSquareIcon as Pencil,
  PlusIcon as Plus,
  TrashIcon as Trash2,
} from '@heroicons/react/24/outline';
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
            <Globe className="size-4 text-[#0A6E61]" />
            Sumber Link Scraping Berita
          </CardTitle>
          <CardDescription>
            Tambahkan URL portal berita, RSS feed, atau akun sosmed publik. Semua sumber aktif ikut di-scrape saat sinkronisasi.
          </CardDescription>
        </div>
        <Button size="sm" onClick={openCreate} className="gap-1.5">
          <Plus className="size-4" />
          Tambah Link Sumber
        </Button>
      </CardHeader>

      <CardContent>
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
                    <div className="text-xs text-[#6B6B6B] truncate max-w-md">{item.url}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="uppercase text-[10px]">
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
                          <span className="text-[11px] text-[#6B6B6B] tabular-nums">
                            {new Date(item.last_fetched_at).toLocaleString('id-ID', {
                              day: '2-digit',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-xs text-[#6B6B6B]">Belum pernah sync</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <button
                      type="button"
                      onClick={() => void handleToggleActive(item)}
                      className="cursor-pointer"
                    >
                      <StatusBadge status={item.is_active ? 'completed' : 'draft'}>
                        {item.is_active ? 'Aktif' : 'Nonaktif'}
                      </StatusBadge>
                    </button>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Button variant="outline" size="sm" onClick={() => openEdit(item)}>
                        <Pencil className="size-3.5" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => void handleDelete(item)}>
                        <Trash2 className="size-3.5 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {sourcesRes.loading && <TableRowsSkeleton rows={4} cols={5} />}
              {!sourcesRes.loading && sourcesRes.error && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-sm text-red-700 py-6">
                    Gagal memuat sumber: {sourcesRes.error}
                  </TableCell>
                </TableRow>
              )}
              {!sourcesRes.loading && !sourcesRes.error && rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-sm text-[#6B6B6B] py-6">
                    Belum ada link sumber scraping.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>

      <Dialog
        open={modal !== null}
        onClose={() => setModal(null)}
        title={modal?.mode === 'edit' ? `Edit Sumber: ${modal.item.name}` : 'Tambah Link Sumber Scraping'}
        description="Tempel URL portal berita, RSS feed, atau profil sosmed publik. Sistem otomatis mendeteksi feed RSS atau indeks berita publiknya."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-medium mb-1">Nama Sumber</label>
            <Input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="mis. Bangka Pos / Instagram Pemkab Babar"
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">URL Portal / RSS / Sosmed</label>
            <Input
              required
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://bangka.tribunnews.com atau https://instagram.com/..."
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium mb-1">Jenis Sumber</label>
              <SelectField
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

          <div className="flex justify-end gap-2 pt-2">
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
