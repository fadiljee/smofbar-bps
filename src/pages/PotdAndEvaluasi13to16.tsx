import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageId } from '../types/smofbar';
import { SubpageLayout } from '../components/SubpageLayout';
import { MatrixCardArtwork } from '../components/VisualAssets';

interface PageProps {
  onNavigate: (page: PageId) => void;
  onOpenMore: () => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

export function AnalisisEvaluasi12(props: PageProps) {
  const dimensions = [
    {
      code: '01 / AKSES',
      title: 'Akses',
      desc: 'Kemudahan akses kapanpun dan dimanapun.',
      score: 4.92,
      pct: '98%',
    },
    {
      code: '02 / TAMPILAN',
      title: 'Tampilan',
      desc: 'Tampilan layar dan tema SMOFBAR.',
      score: 4.85,
      pct: '97%',
    },
    {
      code: '03 / KEMUDAHAN',
      title: 'Kemudahan',
      desc: 'Kemudahan penggunaan (pencarian menu/submenu, monitoring, dsb).',
      score: 4.88,
      pct: '97.6%',
    },
    {
      code: '04 / EDITING',
      title: 'Editing',
      desc: 'Kemudahan pengelola untuk mengedit menu, submenu & tampilan.',
      score: 4.76,
      pct: '95%',
    },
    {
      code: '05 / FITUR',
      title: 'Fitur',
      desc: 'Kepuasan terhadap kelengkapan fitur yang sudah tersedia.',
      score: 4.84,
      pct: '96.8%',
    },
  ];

  return (
    <SubpageLayout
      pageId="12"
      badgeText="BERANDA / EVALUASI SMOFBAR / ANALISIS ANGKET  |  5 VARIABEL EVALUASI & 2 PANEL GRAFIK"
      title="Analisis Evaluasi"
      subtitle="Evaluasi kepuasan penggunaan SMOFBAR berdasarkan 5 variabel utama dan laporan grafik survei internal BPS Bangka Barat."
      {...props}
    >
      {/* Card / 5 Variabel Evaluasi SMOFBAR */}
      <div
        className="bg-white border border-[#d6e0de] rounded-[14px] w-full px-[29px] py-[25px] flex flex-col gap-[16px]"
        data-node-id="1:1410"
      >
        <p className="font-fira font-bold text-[#134f5c] text-[11px]">
          VARIABEL EVALUASI SMOFBAR (5 DIMENSI PENGUKURAN)
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[12px] w-full">
          {dimensions.map((d) => (
            <div
              key={d.code}
              className="bg-[#f7f9f8] border border-[#d6e0de] rounded-[10px] p-[17px] flex flex-col gap-[6px] items-start"
            >
              <span className="font-fira font-bold text-[#134f5c] text-[10px]">{d.code}</span>
              <h3 className="font-jakarta font-bold text-[#0e1d21] text-[15px]">{d.title}</h3>
              <p className="font-jakarta font-normal leading-[18px] text-[#3d5258] text-[12px]">
                {d.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2-Col Embed Hasil Angket Evaluasi */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full" data-node-id="1:1433">
        {/* Embed 01 / Rekap Skor 5 Dimensi */}
        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[12px]">
          <p className="font-fira font-bold text-[#134f5c] text-[11px]">
            EMBED 01  /  GRAFIK DISTRIBUSI SKOR 5 VARIABEL EVALUASI
          </p>
          <div className="bg-[#eef3f1] border border-[#d6e0de] min-h-[190px] rounded-[10px] w-full px-[21px] py-[19px] flex flex-col justify-between gap-3">
            <div className="text-center">
              <p className="font-jakarta font-bold text-[#0e1d21] text-[15px]">
                Visualisasi Grafik Hasil Angket Evaluasi (Custom Embed 1)
              </p>
              <p className="font-fira text-[#546a70] text-[11px]">
                Akses &nbsp;|&nbsp; Tampilan &nbsp;|&nbsp; Kemudahan &nbsp;|&nbsp; Editing
                &nbsp;|&nbsp; Fitur
              </p>
            </div>
            <div className="space-y-2 pt-1">
              {dimensions.map((d) => (
                <div key={d.code} className="flex items-center gap-3 text-[12px]">
                  <span className="font-jakarta font-bold text-[#0e1d21] w-24 shrink-0">
                    {d.title}
                  </span>
                  <div className="flex-1 bg-white h-2.5 rounded-full overflow-hidden border border-[#d6e0de]">
                    <div className="bg-[#134f5c] h-full" style={{ width: d.pct }} />
                  </div>
                  <span className="font-fira font-bold text-[#134f5c] w-12 text-right tabular-nums">
                    {d.score}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Embed 02 / Masukan & Tren Kepuasan */}
        <div className="bg-white border border-[#d6e0de] rounded-[14px] p-[25px] flex flex-col gap-[12px]">
          <p className="font-fira font-bold text-[#134f5c] text-[11px]">
            EMBED 02  /  REKAP MASUKAN &amp; SARAN PENGEMBANGAN SMOFBAR
          </p>
          <div className="bg-[#eef3f1] border border-[#d6e0de] min-h-[190px] rounded-[10px] w-full px-[21px] py-[19px] flex flex-col justify-between gap-3">
            <div className="text-center">
              <p className="font-jakarta font-bold text-[#0e1d21] text-[15px]">
                Ringkasan Masukan Responden &amp; Skor Kepuasan (Custom Embed 2)
              </p>
              <p className="font-fira text-[#546a70] text-[11px]">
                Sumber: Angket Evaluasi SMOFBAR BPS Kabupaten Bangka Barat
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="bg-white border border-[#d6e0de] rounded-[8px] p-3 text-center">
                <div className="font-jakarta font-extrabold text-[22px] text-[#134f5c] tabular-nums">
                  4,85 / 5
                </div>
                <div className="font-jakarta text-[11px] text-[#3d5258]">Indeks Kepuasan</div>
              </div>
              <div className="bg-white border border-[#d6e0de] rounded-[8px] p-3 text-center">
                <div className="font-jakarta font-extrabold text-[22px] text-[#134f5c] tabular-nums">
                  96,9%
                </div>
                <div className="font-jakarta text-[11px] text-[#3d5258]">Sangat Puas / Puas</div>
              </div>
              <div className="bg-white border border-[#d6e0de] rounded-[8px] p-3 text-center">
                <div className="font-jakarta font-extrabold text-[22px] text-[#134f5c] tabular-nums">
                  12 Kanal
                </div>
                <div className="font-jakarta text-[11px] text-[#3d5258]">Tersinkronisasi</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Banner / Form Evaluasi SMOFBAR */}
      <div
        className="bg-[#e7f0e4] border border-[#c5d9bf] rounded-[14px] w-full px-[29px] py-[23px] flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        data-node-id="1:1444"
      >
        <div className="flex gap-[16px] items-center">
          <div className="h-[72px] w-[98px] rounded-[10px] shrink-0 overflow-hidden">
            <MatrixCardArtwork variant={4} />
          </div>
          <div className="flex flex-col gap-[4px]">
            <h3 className="font-jakarta font-bold text-[#0e1d21] text-[18px]">
              Berikan Masukan untuk Pengembangan SMOFBAR
            </h3>
            <p className="font-jakarta font-normal text-[#3d5258] text-[13px]">
              Isi form evaluasi resmi atau buka rekap spreadsheet evaluasi SMOFBAR.
            </p>
          </div>
        </div>
        <a
          href="http://s.bps.go.id/evalsmofbar"
          target="_blank"
          rel="noreferrer"
          className="group bg-[#134f5c] hover:bg-[#195f6f] rounded-[8px] px-[22px] py-[13px] font-jakarta font-bold text-[13px] text-white shrink-0 flex items-center gap-2 transition-colors"
        >
          <span>Isi Form Evaluasi (s.bps.go.id/evalsmofbar)</span>
          <ArrowRight className="size-4 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5" />
        </a>
      </div>
    </SubpageLayout>
  );
}
