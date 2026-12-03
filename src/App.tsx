import React, { useEffect, useState } from 'react';
import { PageId } from './types/smofbar';
import { MoreMenuOverlay } from './components/MoreMenuOverlay';
import { SearchModalOverlay } from './components/SearchModalOverlay';
import { MobileMenuPopover } from './components/MobileMenuPopover';
import { Beranda01 } from './pages/Beranda01';
import { SubbagianUmum02 } from './pages/SubbagianUmum02';
import { ManajemenSdm03 } from './pages/ManajemenSdm03';
import { StatistikSosial04 } from './pages/StatistikSosial04';
import { StatistikProduksi05 } from './pages/StatistikProduksi05';
import { StatistikDistribusi06 } from './pages/StatistikDistribusi06';
import { Nerwilis07 } from './pages/Nerwilis07';
import { Pti08 } from './pages/Pti08';
import {
  LapanganMitra09,
  PembinaanSektoral10,
  ReformasiBirokrasi11,
} from './pages/MorePages09to12';
import { AnalisisEvaluasi12 } from './pages/PotdAndEvaluasi13to16';
import {
  MobileBerandaM1,
  MobileSubbagianUmumM2,
  PetaSitus00,
} from './pages/SitemapAndMobile';
import {
  DataDeletionPage,
  PrivacyPolicyPage,
  TermsConditionsPage,
} from './pages/LegalPages';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('01');
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigate = (page: PageId, anchor?: string) => {
    setCurrentPage(page);
    setIsMoreOpen(false);
    setIsSearchOpen(false);
    setIsMobileMenuOpen(false);

    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsMoreOpen(false);
        setIsMobileMenuOpen(false);
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsMoreOpen(false);
        setIsSearchOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const commonProps = {
    isMoreOpen,
    onNavigate: handleNavigate,
    onOpenMore: () => setIsMoreOpen((v) => !v),
    onOpenSearch: () => setIsSearchOpen(true),
    onOpenMobileMenu: () => setIsMobileMenuOpen(true),
  };

  const renderPage = () => {
    switch (currentPage) {
      case '00':
        return <PetaSitus00 {...commonProps} />;
      case '01':
        return <Beranda01 {...commonProps} />;
      case '02':
        return <SubbagianUmum02 {...commonProps} />;
      case '03':
        return <ManajemenSdm03 {...commonProps} />;
      case '04':
        return <StatistikSosial04 {...commonProps} />;
      case '05':
        return <StatistikProduksi05 {...commonProps} />;
      case '06':
        return <StatistikDistribusi06 {...commonProps} />;
      case '07':
        return <Nerwilis07 {...commonProps} />;
      case '08':
        return <Pti08 {...commonProps} />;
      case '09':
        return <LapanganMitra09 {...commonProps} />;
      case '10':
        return <PembinaanSektoral10 {...commonProps} />;
      case '11':
        return <ReformasiBirokrasi11 {...commonProps} />;
      case '12':
        return <AnalisisEvaluasi12 {...commonProps} />;
      case 'M1':
        return <MobileBerandaM1 {...commonProps} />;
      case 'M2':
        return <MobileSubbagianUmumM2 {...commonProps} />;
      case 'privacy':
        return <PrivacyPolicyPage {...commonProps} />;
      case 'terms':
        return <TermsConditionsPage {...commonProps} />;
      case 'data-deletion':
        return <DataDeletionPage {...commonProps} />;
      default:
        return <Beranda01 {...commonProps} />;
    }
  };

  return (
    <>
      {renderPage()}

      <MoreMenuOverlay
        isOpen={isMoreOpen}
        currentPage={currentPage}
        onClose={() => setIsMoreOpen(false)}
        onNavigate={handleNavigate}
      />

      <SearchModalOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      <MobileMenuPopover
        isOpen={isMobileMenuOpen}
        currentPage={currentPage}
        onClose={() => setIsMobileMenuOpen(false)}
        onNavigate={handleNavigate}
      />
    </>
  );
}

export default App;
