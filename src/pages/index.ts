import React from 'react';
import { PageId, PageNavigationProps } from '../types';
import { AdminDashboardPage } from './admin/AdminDashboardPage';
import { BerandaPage } from './home/BerandaPage';
import { DataDeletionPage } from './legal/DataDeletionPage';
import { PrivacyPolicyPage } from './legal/PrivacyPolicyPage';
import { TermsConditionsPage } from './legal/TermsConditionsPage';
import { MobileBerandaPage } from './preview/MobileBerandaPage';
import { MobileSubbagianUmumPage } from './preview/MobileSubbagianUmumPage';
import { PetaSitusPage } from './preview/PetaSitusPage';
import { AktivitasPage } from './subpages/AktivitasPage';
import { AnalisisEvaluasiPage } from './subpages/AnalisisEvaluasiPage';
import { InovasiPage } from './subpages/InovasiPage';
import { LapanganMitraPage } from './subpages/LapanganMitraPage';
import { ManajemenSdmPage } from './subpages/ManajemenSdmPage';
import { NerwilisPage } from './subpages/NerwilisPage';
import { PembinaanSektoralPage } from './subpages/PembinaanSektoralPage';
import { PtiPage } from './subpages/PtiPage';
import { ReformasiBirokrasiPage } from './subpages/ReformasiBirokrasiPage';
import { StatistikDistribusiPage } from './subpages/StatistikDistribusiPage';
import { StatistikProduksiPage } from './subpages/StatistikProduksiPage';
import { StatistikSosialPage } from './subpages/StatistikSosialPage';
import { SubbagianUmumPage } from './subpages/SubbagianUmumPage';
import { TimHumasPage } from './subpages/TimHumasPage';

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
