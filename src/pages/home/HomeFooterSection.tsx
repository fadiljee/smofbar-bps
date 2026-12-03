import React from 'react';
import { ArrowRight, ArrowUp, ArrowUpRight } from 'lucide-react';
import { BpsLogoBadge, SocialIconBadge } from '../../components';
import { PageId } from '../../types';

interface HomeFooterSectionProps {
  onNavigate: (page: PageId) => void;
}

const SOCIAL_LINKS: { type: 'ig' | 'yt' | 'fb'; label: string; href: string }[] = [
  { type: 'ig', label: 'Instagram', href: 'https://www.instagram.com/bpskabbangkabarat/' },
  { type: 'yt', label: 'YouTube', href: 'https://www.youtube.com/channel/UCGAZVY1p74KlQbs1L1KhGtg' },
  { type: 'fb', label: 'Facebook', href: 'https://www.facebook.com/bpsbabar/' },
];

export function HomeFooterSection({ onNavigate }: HomeFooterSectionProps) {
  return (
    <footer
      id="section-footer"
      className="bg-[#1d2b30] relative shrink-0 w-full mt-auto"
      data-node-id="1:180"
      data-name="Section 06 / Civic Dark Footer"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] pt-[64px] pb-[44px]">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-[40px]" data-node-id="1:181">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-10 w-full">
            {/* Col 1: Identity */}
            <div className="w-full lg:w-[420px] flex flex-col gap-[14px] items-start">
              <BpsLogoBadge className="h-[42px] w-[84px]" />
              <p className="font-jakarta font-bold text-[#f7f9f8] text-[16px]">
                Badan Pusat Statistik Kabupaten Bangka Barat
              </p>
              <p className="font-jakarta font-normal leading-[21px] text-[#a8bcc0] text-[13px]">
                Portal Smart Office (SMOFBAR) penyedia layanan kerja internal, dokumentasi
                administrasi, dan diseminasi indikator statistik resmi daerah.
              </p>
            </div>

            {/* Col 2: Quick Links */}
            <div className="w-full lg:w-[300px] flex flex-col gap-[10px] items-start">
              <p className="font-fira font-medium text-[#facc15] text-[11px]">
                AKSES CEPAT PORTAL
              </p>
              <a
                href="https://skd.bps.go.id/SKD2022/web/hasil/dashboard/index"
                target="_blank"
                rel="noreferrer"
                className="group py-[6px] font-jakarta font-semibold text-[#e2eff2] hover:text-[#facc15] text-[14px] flex items-center gap-1.5 transition-colors"
              >
                <span>Dashboard Survei Kebutuhan Data (SKD)</span>
                <ArrowUpRight className="size-4 text-[#facc15] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <button
                onClick={() => onNavigate('02')}
                className="font-jakarta font-normal text-[#a8bcc0] hover:text-white text-[13px] cursor-pointer text-left"
              >
                Subbagian Umum &amp; Kepegawaian
              </button>
              <button
                onClick={() => onNavigate('04')}
                className="font-jakarta font-normal text-[#a8bcc0] hover:text-white text-[13px] cursor-pointer text-left"
              >
                Fungsi Statistik Sosial, Produksi &amp; Distribusi
              </button>
              <button
                onClick={() => onNavigate('07')}
                className="font-jakarta font-normal text-[#a8bcc0] hover:text-white text-[13px] cursor-pointer text-left"
              >
                Nerwilis, PTI, Pembinaan Sektoral &amp; RB
              </button>
            </div>

            {/* Col 3: Official Social Media */}
            <div className="w-full lg:w-[420px] flex flex-col gap-[12px] items-start">
              <p className="font-fira font-medium text-[#facc15] text-[11px]">
                MEDIA SOSIAL RESMI BPS BANGKA BARAT
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px] w-full">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.type}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#1d282b] hover:bg-[#263539] border border-[#2c3d42] min-h-[48px] rounded-[10px] px-[15px] py-[11px] flex gap-[10px] items-center transition-colors"
                  >
                    <SocialIconBadge type={social.type} />
                    <span className="font-jakarta font-semibold text-[#f7f9f8] text-[13px]">
                      {social.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Copyright & Legal Trio Row */}
          <div className="border-t border-[#263438] pt-[25px] flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <p className="font-jakarta font-normal text-[#a8bcc0] text-[13px]">
                Copyright @ BPS Kabupaten Bangka Barat. Seluruh hak cipta dilindungi.
              </p>
              <div className="flex items-center gap-3 text-[12px] font-jakarta text-[#9bb6bc]">
                <button
                  onClick={() => onNavigate('privacy')}
                  className="hover:text-[#facc15] cursor-pointer"
                >
                  Kebijakan Privasi
                </button>
                <span>•</span>
                <button
                  onClick={() => onNavigate('terms')}
                  className="hover:text-[#facc15] cursor-pointer"
                >
                  Syarat &amp; Ketentuan
                </button>
                <span>•</span>
                <button
                  onClick={() => onNavigate('data-deletion')}
                  className="hover:text-[#facc15] cursor-pointer"
                >
                  Hapus Data
                </button>
              </div>
            </div>

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group bg-[#1d282b] hover:bg-[#134f5c] border border-[#354b52] hover:border-[#facc15]/60 cursor-pointer min-h-[42px] rounded-[10px] pl-[16px] pr-[12px] py-[8px] font-jakarta font-semibold text-[#f7f9f8] text-[13px] flex items-center gap-[10px] transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
            >
              <span>Kembali ke Atas</span>
              <span className="size-[26px] rounded-[7px] bg-[#0c343d] group-hover:bg-[#facc15] border border-[#2b6b79] group-hover:border-[#facc15] flex items-center justify-center transition-colors duration-200">
                <ArrowUp className="size-3.5 text-[#facc15] group-hover:text-[#0c343d] transition-transform duration-200 group-hover:-translate-y-0.5" />
              </span>
            </button>
          </div>

          {/* Footer Presentation Stepper (01/12) */}
          <div
            className="bg-[#1c2b2f] border border-[#2b4349] rounded-[10px] w-full px-[21px] py-[15px] flex flex-col sm:flex-row items-center justify-between gap-3"
            data-node-id="1:210"
          >
            <p className="font-fira font-medium text-[#a3bec4] text-[12px]">
              ALUR PRESENTASI: 01 / 12 &nbsp;|&nbsp; BERANDA PORTAL SMOFBAR (index.html)
            </p>
            <div className="flex flex-wrap gap-[10px] items-center">
              <button
                onClick={() => onNavigate('00')}
                className="bg-[#0c343d] hover:bg-[#103e4a] border border-[#2b5b66] rounded-[8px] px-[15px] py-[9px] font-jakarta font-semibold text-[#e7f0e4] text-[13px] cursor-pointer transition-colors"
              >
                Peta Situs &amp; Alur (00)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('02')}
                className="group bg-[#e5c158] hover:bg-[#ecd075] rounded-[8px] px-[16px] py-[8px] min-h-[44px] sm:min-h-0 font-jakarta font-bold text-[#1a454f] text-[13px] flex items-center gap-1.5 transition-all"
              >
                <span>Lanjut 02: Subbagian Umum</span>
                <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
