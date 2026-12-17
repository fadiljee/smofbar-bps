import React, { lazy } from 'react';
import { PageId, PageNavigationProps } from '../types';
import { BerandaPage } from './home/BerandaPage';

const AdminDashboardPage = lazy(() =>
  import('./admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);
const DataDeletionPage = lazy(() =>
  import('./legal/DataDeletionPage').then((m) => ({ default: m.DataDeletionPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./legal/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsConditionsPage = lazy(() =>
  import('./legal/TermsConditionsPage').then((m) => ({ default: m.TermsConditionsPage }))
);
const MobileBerandaPage = lazy(() =>
  import('./preview/MobileBerandaPage').then((m) => ({ default: m.MobileBerandaPage }))
);
const MobileSubbagianUmumPage = lazy(() =>
  import('./preview/MobileSubbagianUmumPage').then((m) => ({ default: m.MobileSubbagianUmumPage }))
);
const PetaSitusPage = lazy(() =>
  import('./preview/PetaSitusPage').then((m) => ({ default: m.PetaSitusPage }))
);
const AktivitasPage = lazy(() =>
  import('./subpages/AktivitasPage').then((m) => ({ default: m.AktivitasPage }))
);
const AnalisisEvaluasiPage = lazy(() =>
  import('./subpages/AnalisisEvaluasiPage').then((m) => ({ default: m.AnalisisEvaluasiPage }))
);
const InovasiPage = lazy(() =>
  import('./subpages/InovasiPage').then((m) => ({ default: m.InovasiPage }))
);
const LapanganMitraPage = lazy(() =>
  import('./subpages/LapanganMitraPage').then((m) => ({ default: m.LapanganMitraPage }))
);
const ManajemenSdmPage = lazy(() =>
  import('./subpages/ManajemenSdmPage').then((m) => ({ default: m.ManajemenSdmPage }))
);
const NerwilisPage = lazy(() =>
  import('./subpages/NerwilisPage').then((m) => ({ default: m.NerwilisPage }))
);
const PembinaanSektoralPage = lazy(() =>
  import('./subpages/PembinaanSektoralPage').then((m) => ({ default: m.PembinaanSektoralPage }))
);
const PtiPage = lazy(() =>
  import('./subpages/PtiPage').then((m) => ({ default: m.PtiPage }))
);
const ReformasiBirokrasiPage = lazy(() =>
  import('./subpages/ReformasiBirokrasiPage').then((m) => ({ default: m.ReformasiBirokrasiPage }))
);
const StatistikDistribusiPage = lazy(() =>
  import('./subpages/StatistikDistribusiPage').then((m) => ({ default: m.StatistikDistribusiPage }))
);
const StatistikProduksiPage = lazy(() =>
  import('./subpages/StatistikProduksiPage').then((m) => ({ default: m.StatistikProduksiPage }))
);
const StatistikSosialPage = lazy(() =>
  import('./subpages/StatistikSosialPage').then((m) => ({ default: m.StatistikSosialPage }))
);
const SubbagianUmumPage = lazy(() =>
  import('./subpages/SubbagianUmumPage').then((m) => ({ default: m.SubbagianUmumPage }))
);
const TimHumasPage = lazy(() =>
  import('./subpages/TimHumasPage').then((m) => ({ default: m.TimHumasPage }))
);

export const PAGE_REGISTRY: Record<PageId, React.ComponentType<PageNavigationProps>> = {
  '00': PetaSitusPage,
  '01': BerandaPage,
  '02': SubbagianUmumPage,
  '03': ManajemenSdmPage,
  '04': StatistikSosialPage,
  '05': StatistikProduksiPage,
  '06': StatistikDistribusiPage,
  '07': NerwilisPage,
  '08': PtiPage,
  '09': LapanganMitraPage,
  '10': PembinaanSektoralPage,
  '11': ReformasiBirokrasiPage,
  '12': TimHumasPage,
  '13': InovasiPage,
  '14': AnalisisEvaluasiPage,
  '15': AktivitasPage,
  admin: AdminDashboardPage,
  M1: MobileBerandaPage,
  M2: MobileSubbagianUmumPage,
  privacy: PrivacyPolicyPage,
  terms: TermsConditionsPage,
  'data-deletion': DataDeletionPage,
};
