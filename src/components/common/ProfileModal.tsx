import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Camera as CameraIcon,
  Eye as EyeIcon,
  EyeOff as EyeSlashIcon,
  KeyRound as KeyIcon,
  Trash2 as TrashIcon,
  CircleUser as UserCircleIcon,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api, extractErrorMessage } from '../../lib/api';
import { compressImageFile, formatFileSize } from '../../lib/imageCompress';
import { Button } from '../ui/button';
import { Dialog } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
  initialTab?: 'profile' | 'password';
}

function getInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? '')
      .join('') || 'U'
  );
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  open,
  onClose,
  initialTab = 'profile',
}) => {
  const { user, refreshMe, changePassword } = useAuth();
  const [tab, setTab] = useState<'profile' | 'password'>(initialTab);

  // Profile form
  const [name, setName] = useState('');
  const [nipBps, setNipBps] = useState('');
  const [position, setPosition] = useState('');
  const [division, setDivision] = useState('');
  const [rank, setRank] = useState('');
  const [grade, setGrade] = useState('');
  const [tmtBpsBabar, setTmtBpsBabar] = useState('');
  const [phone, setPhone] = useState('');
  const [personalEmail, setPersonalEmail] = useState('');
  const [bankName, setBankName] = useState('');
  const [bankAccountNumber, setBankAccountNumber] = useState('');
  const [officialVehicle, setOfficialVehicle] = useState('');
  const [vehiclePlate, setVehiclePlate] = useState('');
  const [npwp, setNpwp] = useState('');
  const [nik, setNik] = useState('');
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [removeAvatar, setRemoveAvatar] = useState(false);
  const [compressInfo, setCompressInfo] = useState<string | null>(null);
  const [compressing, setCompressing] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  // Password form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const [notice, setNotice] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (!open || !user) return;
    setTab(initialTab);
    setName(user.name ?? '');
    setNipBps(user.nip_bps ?? '');
    setPosition(user.position ?? '');
    setDivision(user.division ?? '');
    setRank(user.rank ?? '');
    setGrade(user.grade ?? '');
    setTmtBpsBabar(user.tmt_bps_babar ?? '');
    setPhone(user.phone ?? '');
    setPersonalEmail(user.personal_email ?? '');
    setBankName(user.bank_name ?? '');
    setBankAccountNumber(user.bank_account_number ?? '');
    setOfficialVehicle(user.official_vehicle ?? '');
    setVehiclePlate(user.vehicle_plate ?? '');
    setNpwp(user.npwp ?? '');
    setNik(user.nik ?? '');
    setAvatarFile(null);
    setAvatarPreview(user.avatar_url ?? null);
    setRemoveAvatar(false);
    setCompressInfo(null);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setShowCurrent(false);
    setShowNew(false);
    setNotice(null);
  }, [open, user, initialTab]);

  const handleSelectAvatar = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.files?.[0];
    e.target.value = '';
    if (!raw) return;
    if (!raw.type.startsWith('image/')) {
      setNotice({ kind: 'error', text: 'Foto profil harus berupa gambar (JPG, PNG, atau WebP).' });
      return;
    }
    setNotice(null);
    setCompressing(true);
    try {
      const res = await compressImageFile(raw, 512, 0.8);
      setAvatarFile(res.file);
      setRemoveAvatar(false);
      setAvatarPreview(URL.createObjectURL(res.file));
      setCompressInfo(
        `Dioptimasi: ${formatFileSize(res.originalBytes)} menjadi ${formatFileSize(res.compressedBytes)}`
      );
    } catch (err) {
      setNotice({ kind: 'error', text: extractErrorMessage(err, 'Gagal memproses foto profil.') });
    } finally {
      setCompressing(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setNotice({ kind: 'error', text: 'Nama lengkap wajib diisi.' });
      return;
    }
    setNotice(null);
    setSavingProfile(true);
    try {
      const formData = new FormData();
      formData.append('name', name.trim());
      formData.append('nip_bps', nipBps.trim());
      formData.append('position', position.trim());
      formData.append('division', division.trim());
      formData.append('rank', rank.trim());
      formData.append('grade', grade.trim());
      formData.append('tmt_bps_babar', tmtBpsBabar.trim());
      formData.append('phone', phone.trim());
      formData.append('personal_email', personalEmail.trim());
      formData.append('bank_name', bankName.trim());
      formData.append('bank_account_number', bankAccountNumber.trim());
      formData.append('official_vehicle', officialVehicle.trim());
      formData.append('vehicle_plate', vehiclePlate.trim());
      formData.append('npwp', npwp.trim());
      formData.append('nik', nik.trim());
      if (avatarFile) {
        formData.append('avatar', avatarFile);
      } else if (removeAvatar) {
        formData.append('remove_avatar', '1');
      }

      await api('/api/me/profile', {
        method: 'POST',
        body: formData,
      });
      await refreshMe();
      setAvatarFile(null);
      setCompressInfo(null);
      setNotice({ kind: 'success', text: 'Profil berhasil diperbarui.' });
    } catch (err) {
      setNotice({ kind: 'error', text: extractErrorMessage(err, 'Gagal menyimpan profil.') });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSavePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setNotice({ kind: 'error', text: 'Konfirmasi kata sandi baru tidak cocok.' });
      return;
    }
    setNotice(null);
    setSavingPassword(true);
    try {
      await changePassword(currentPassword, newPassword, confirmPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setNotice({ kind: 'success', text: 'Kata sandi berhasil diperbarui.' });
    } catch (err) {
      setNotice({ kind: 'error', text: extractErrorMessage(err, 'Gagal mengganti kata sandi.') });
    } finally {
      setSavingPassword(false);
    }
  };

  if (!user) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Profil Akun"
      description="Ubah nama tampilan, foto profil, atau kata sandi akun Anda."
      className="h-[640px] max-h-[88vh]"
      bodyClassName="overflow-hidden flex flex-col"
    >
      <div className="flex flex-col flex-1 min-h-0 gap-4">
        {/* Tab Switcher (shadcn Tabs) */}
        <Tabs
          value={tab}
          onValueChange={(v) => {
            setTab(v as 'profile' | 'password');
            setNotice(null);
          }}
        >
          <TabsList aria-label="Menu profil akun" className="grid grid-cols-2 w-full">
            <TabsTrigger value="profile">
              <UserCircleIcon className="size-4" aria-hidden="true" />
              <span>Profil Saya</span>
            </TabsTrigger>
            <TabsTrigger value="password">
              <KeyIcon className="size-4" aria-hidden="true" />
              <span>Ganti Kata Sandi</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex-1 min-h-0 overflow-y-auto pr-1 flex flex-col gap-4">
          {notice && (
            <div
              role="status"
              className={`rounded-xl px-3.5 py-2.5 text-[12.5px] font-medium ring-1 shrink-0 ${
                notice.kind === 'success'
                  ? 'bg-[#E8F3FF] text-[#0A58CA] ring-[#0B63CE]/25'
                  : 'bg-red-50 text-red-800 ring-red-200'
              }`}
            >
              {notice.text}
            </div>
          )}

          <AnimatePresence mode="wait" initial={false}>
            {tab === 'profile' ? (
              <motion.form
                key="tab-profile"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleSaveProfile}
                className="flex flex-col flex-1 space-y-4"
              >
            {/* Avatar Upload */}
            <div className="flex items-center gap-4 rounded-2xl bg-[#FAFAFA] p-4 ring-1 ring-[#E6E6E6]">
              <div className="size-16 rounded-full overflow-hidden bg-[#E8F3FF] text-[#0A58CA] font-bold text-lg flex items-center justify-center shrink-0 ring-2 ring-[#0B63CE]/20">
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt={`Foto profil ${name || user.name || 'Pengguna'}`}
                    className="size-full object-cover"
                  />
                ) : (
                  getInitials(name || user.name || 'U')
                )}
              </div>

              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <label
                    htmlFor="profile-avatar-input"
                    className="inline-flex items-center gap-1.5 min-h-10 px-3.5 rounded-[10px] bg-white hover:bg-[#F5F5F5] text-[#1C1C1C] text-[12.5px] font-semibold ring-1 ring-[#D4D4D4] cursor-pointer transition-colors"
                  >
                    <CameraIcon className="size-4 text-[#0A58CA]" aria-hidden="true" />
                    <span>{compressing ? 'Memproses...' : 'Upload Foto'}</span>
                    <input
                      id="profile-avatar-input"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleSelectAvatar}
                      disabled={compressing}
                      className="sr-only"
                    />
                  </label>

                  {avatarPreview && (
                    <button
                      type="button"
                      onClick={() => {
                        setAvatarFile(null);
                        setAvatarPreview(null);
                        setRemoveAvatar(true);
                        setCompressInfo(null);
                      }}
                      className="inline-flex items-center gap-1 min-h-10 px-3 rounded-[10px] text-[12.5px] font-medium text-red-700 hover:bg-red-50 cursor-pointer transition-colors"
                    >
                      <TrashIcon className="size-4" aria-hidden="true" />
                      <span>Hapus</span>
                    </button>
                  )}
                </div>

                <p className="text-[11.5px] text-[#6B6B6B]">
                  {compressInfo ?? 'JPG, PNG, atau WebP. Otomatis dipotong persegi dan dikompresi.'}
                </p>
              </div>
            </div>

            {/* Info Akun Read-Only (Kredensial Login) */}
            <div className="rounded-[12px] bg-[#F7F7F7] px-3.5 py-3 text-[12px] text-[#525252] grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <span className="text-[#737373] block text-[11px]">NIP (Login)</span>
                <span className="font-mono font-medium text-[#1C1C1C]">{user.nip || '-'}</span>
              </div>
              <div>
                <span className="text-[#737373] block text-[11px]">Email BPS (Login)</span>
                <span className="font-medium text-[#1C1C1C] truncate block">
                  {user.email || '-'}
                </span>
              </div>
            </div>

            {/* Data Diri Pegawai (Dapat Diedit) */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="profile-name">Nama Lengkap</Label>
                  <Input
                    id="profile-name"
                    required
                    maxLength={120}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masukkan nama lengkap"
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profile-nip-bps">NIP BPS</Label>
                  <Input
                    id="profile-nip-bps"
                    value={nipBps}
                    onChange={(e) => setNipBps(e.target.value)}
                    placeholder="34005xxxx"
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profile-gmail">Gmail</Label>
                  <Input
                    id="profile-gmail"
                    type="email"
                    value={personalEmail}
                    onChange={(e) => setPersonalEmail(e.target.value)}
                    placeholder="nama@gmail.com"
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profile-pos">Jabatan</Label>
                  <Input
                    id="profile-pos"
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    placeholder="Statistisi Ahli Pertama"
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profile-div">Fungsi / Subbag</Label>
                  <Input
                    id="profile-div"
                    value={division}
                    onChange={(e) => setDivision(e.target.value)}
                    placeholder="Subbagian Umum / IPDS"
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profile-rank">Pangkat</Label>
                  <Input
                    id="profile-rank"
                    value={rank}
                    onChange={(e) => setRank(e.target.value)}
                    placeholder="Penata Muda"
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profile-grade">Golongan / Ruang</Label>
                  <Input
                    id="profile-grade"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    placeholder="III/a"
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profile-tmt">TMT BPS Babar</Label>
                  <Input
                    id="profile-tmt"
                    type="date"
                    value={tmtBpsBabar}
                    onChange={(e) => setTmtBpsBabar(e.target.value)}
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profile-phone">No. HP / Telepon</Label>
                  <Input
                    id="profile-phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    className="h-10"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-[#E6E6E6] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="profile-vehicle">Kendaraan Dinas</Label>
                  <Input
                    id="profile-vehicle"
                    value={officialVehicle}
                    onChange={(e) => setOfficialVehicle(e.target.value)}
                    placeholder="Honda Vario / Tidak Ada"
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profile-plate">Nomor Plat</Label>
                  <Input
                    id="profile-plate"
                    value={vehiclePlate}
                    onChange={(e) => setVehiclePlate(e.target.value)}
                    placeholder="BN 1234 XX"
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profile-nik">NIK</Label>
                  <Input
                    id="profile-nik"
                    value={nik}
                    onChange={(e) => setNik(e.target.value)}
                    placeholder="1905xxxxxxxxxxxx"
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profile-npwp">NPWP</Label>
                  <Input
                    id="profile-npwp"
                    value={npwp}
                    onChange={(e) => setNpwp(e.target.value)}
                    placeholder="xx.xxx.xxx.x-xxx.xxx"
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profile-bank">Nama Bank</Label>
                  <Input
                    id="profile-bank"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    placeholder="BRI / BNI / Mandiri"
                    className="h-10"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profile-rek">Nomor Rekening</Label>
                  <Input
                    id="profile-rek"
                    value={bankAccountNumber}
                    onChange={(e) => setBankAccountNumber(e.target.value)}
                    placeholder="Nomor rekening aktif"
                    className="h-10"
                  />
                </div>
              </div>
            </div>

            <div className="mt-auto flex justify-end gap-2 pt-3 border-t border-[#E6E6E6]">
              <Button type="button" variant="outline" onClick={onClose}>
                Tutup
              </Button>
              <Button type="submit" disabled={savingProfile || compressing}>
                {savingProfile ? 'Menyimpan...' : 'Simpan Profil'}
              </Button>
            </div>
          </motion.form>
        ) : (
          <motion.form
            key="tab-password"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleSavePassword}
            className="flex flex-col flex-1 space-y-4"
          >
            <div className="space-y-1.5">
              <Label htmlFor="profile-curr-pwd">Kata Sandi Saat Ini</Label>
              <div className="relative">
                <Input
                  id="profile-curr-pwd"
                  type={showCurrent ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Masukkan kata sandi saat ini"
                  className="h-11 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent((v) => !v)}
                  aria-label={showCurrent ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 size-9 rounded-[8px] text-[#6B6B6B] hover:text-[#1C1C1C] flex items-center justify-center cursor-pointer"
                >
                  {showCurrent ? <EyeSlashIcon className="size-4" /> : <EyeIcon className="size-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="profile-new-pwd">Kata Sandi Baru</Label>
              <div className="relative">
                <Input
                  id="profile-new-pwd"
                  type={showNew ? 'text' : 'password'}
                  required
                  minLength={10}
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimal 10 karakter (huruf dan angka)"
                  className="h-11 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowNew((v) => !v)}
                  aria-label={showNew ? 'Sembunyikan kata sandi baru' : 'Tampilkan kata sandi baru'}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 size-9 rounded-[8px] text-[#6B6B6B] hover:text-[#1C1C1C] flex items-center justify-center cursor-pointer"
                >
                  {showNew ? <EyeSlashIcon className="size-4" /> : <EyeIcon className="size-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="profile-confirm-pwd">Konfirmasi Kata Sandi Baru</Label>
              <Input
                id="profile-confirm-pwd"
                type={showNew ? 'text' : 'password'}
                required
                minLength={10}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ulangi kata sandi baru"
                className="h-11"
              />
            </div>

            <div className="mt-auto flex justify-end gap-2 pt-3 border-t border-[#E6E6E6]">
              <Button type="button" variant="outline" onClick={onClose}>
                Tutup
              </Button>
              <Button type="submit" disabled={savingPassword}>
                {savingPassword ? 'Menyimpan...' : 'Simpan Kata Sandi'}
              </Button>
            </div>
          </motion.form>
        )}
          </AnimatePresence>
        </div>
      </div>
    </Dialog>
  );
};
