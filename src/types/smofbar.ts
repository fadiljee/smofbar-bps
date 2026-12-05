export type PageId =
  | '00'
  | '01'
  | '02'
  | '03'
  | '04'
  | '05'
  | '06'
  | '07'
  | '08'
  | '09'
  | '10'
  | '11'
  | '12'
  | '13'
  | 'admin'
  | 'dashboard-login'
  | 'M1'
  | 'M2'
  | 'privacy'
  | 'terms'
  | 'data-deletion';

export interface PageNavigationProps {
  isMoreOpen?: boolean;
  onNavigate: (page: PageId, anchor?: string) => void;
  onOpenMore: () => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

export interface PageMeta {
  id: PageId;
  code: string;
  fileName: string;
  title: string;
  shortTitle: string;
  summary: string;
  flowGroup: '00' | '01' | '02' | '03' | '04' | '05';
  moreLabel?: string;
}

export interface NavItem {
  id: PageId;
  label: string;
  code?: string;
}

export interface SearchEntryItem {
  id: number;
  label: string;
  pageId: PageId;
  sectionAnchor?: string;
  isHighlightSage?: boolean;
  keywords: string;
}

export interface PotretSlideItem {
  slide: number;
  code: string;
  title: string;
  subtitle: string;
  metricValue: string;
  metricLabel: string;
  highlights: string[];
  accentColor: string;
}
