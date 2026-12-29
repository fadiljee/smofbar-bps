export interface AuthTeam {
  id?: number;
  code: string;
  name: string;
  role: 'admin' | 'member';
  is_primary: boolean;
}

export interface AuthUser {
  id: number;
  name: string;
  nip: string;
  nip_bps?: string | null;
  position?: string | null;
  division?: string | null;
  grade?: string | null;
  rank?: string | null;
  rank_grade?: string | null;
  status?: 'pns' | 'pppk' | 'ppnpn' | 'tenaga_ahli';
  phone?: string | null;
  email: string | null;
  personal_email?: string | null;
  bank_name?: string | null;
  bank_account_number?: string | null;
  official_vehicle?: string | null;
  vehicle_plate?: string | null;
  npwp?: string | null;
  nik?: string | null;
  tmt_bps_babar?: string | null;
  avatar_url?: string | null;
  is_super_admin: boolean;
  is_head?: boolean;
  must_change_password: boolean;
  can_access_admin: boolean;
  teams: AuthTeam[];
}

export interface ApiPage {
  id?: number;
  code: string;
  slug: string;
  title: string;
  subtitle: string | null;
  in_more_menu: boolean;
  is_active?: boolean;
  sort_order: number;
  team_id?: number | null;
  team?: { id: number; code: string; name: string } | null;
}

export interface ApiLink {
  id: number;
  team_id?: number;
  section: string;
  title: string;
  description: string | null;
  url: string;
  icon: string | null;
  badge: string | null;
  sort_order?: number;
  is_active?: boolean;
}

export type TeamCardSpan = 'half' | 'full' | 'third';
export type TeamCardVariant = 'default' | 'mint' | 'dark' | 'outline';
export type TeamCardItemStyle = 'pills' | 'list' | 'grid' | 'compact';
export type TeamCardIconKey =
  | 'none'
  | 'folder'
  | 'spreadsheet'
  | 'chart'
  | 'users'
  | 'map'
  | 'shield'
  | 'globe'
  | 'megaphone'
  | 'clipboard'
  | 'book'
  | 'building';
export type TeamCardIconTone = 'mint' | 'brand' | 'teal' | 'neutral' | 'dark';

export interface TeamCardDisplayConfig {
  span?: TeamCardSpan;
  variant?: TeamCardVariant;
  item_style?: TeamCardItemStyle;
  icon?: TeamCardIconKey;
  icon_tone?: TeamCardIconTone;
  kicker?: string;
  badge_text?: string;
  show_count?: boolean;
}

export interface ApiTeamCard {
  id: number;
  team_id: number;
  section: string;
  title: string;
  description: string | null;
  display_config?: TeamCardDisplayConfig | null;
  sort_order: number;
  is_active: boolean;
}

export interface ApiPageDetail {
  page: {
    code: string;
    slug: string;
    title: string;
    subtitle: string | null;
  };
  cards?: ApiTeamCard[];
  links: Record<string, ApiLink[]>;
}

export interface ApiNewsCategory {
  id: number;
  slug: string;
  name: string;
}

export interface ApiNewsItem {
  id: number;
  title: string;
  url: string;
  source: string;
  region: string | null;
  summary?: string | null;
  image_url: string | null;
  published_at: string;
  category: ApiNewsCategory | null;
}

export interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta?: PaginationMeta;
  current_page?: number;
  last_page?: number;
  per_page?: number;
  total?: number;
}

export interface ApiEmployee {
  id: number;
  name: string;
  position: string | null;
  division?: string | null;
  grade: string | null;
  rank?: string | null;
  rank_grade?: string | null;
  status: 'pns' | 'pppk' | 'ppnpn' | 'tenaga_ahli';
  is_active: boolean;
  nip?: string;
  nip_bps?: string | null;
  email?: string | null;
  personal_email?: string | null;
  phone?: string | null;
  bank_name?: string | null;
  bank_account_number?: string | null;
  official_vehicle?: string | null;
  vehicle_plate?: string | null;
  npwp?: string | null;
  nik?: string | null;
  tmt_bps_babar?: string | null;
  avatar_url?: string | null;
  teams?: string[];
}

export interface ApiSlide {
  id: number;
  context:
    | 'potret'
    | 'struktur_tim'
    | 'distribusi_dokumentasi'
    | 'distribusi_inflasi'
    | 'produksi_hayati'
    | 'produksi_mineral'
    | 'produksi_industri'
    | 'sosial_dokumentasi';
  title: string;
  caption: string | null;
  image_url: string;
  sort_order: number;
  is_active: boolean;
}

export interface ApiMacroIndicator {
  id: number;
  code: string;
  value: string;
  label: string;
  note: string;
  period: string | null;
  source_url: string | null;
  tone: 'success' | 'brand';
  sort_order: number;
  is_active: boolean;
}

export interface ApiProductionSurvey {
  id: number;
  production_pillar_id: number;
  code: string | null;
  name: string;
  url: string | null;
  is_active: boolean;
}

export interface ApiProductionPillar {
  id: number;
  name: string;
  sort_order: number;
  surveys: ApiProductionSurvey[];
}

export interface ApiSektoralAgenda {
  id: number;
  year: number;
  series: number;
  title: string;
  scheduled_at: string | null;
  zoom_url: string | null;
  attendance_url: string | null;
  certificate_url: string | null;
}

export interface ApiSektoralModule {
  id: number;
  title: string;
  description: string | null;
  url: string | null;
  sort_order: number;
}

export interface ApiBimtekArchive {
  id: number;
  year: number;
  title: string;
  url: string | null;
  held_at: string | null;
}

export interface ApiSektoralResponse {
  agendas: ApiSektoralAgenda[];
  modules: ApiSektoralModule[];
  bimtek_archives: ApiBimtekArchive[];
}

export interface ApiSektoralActivity {
  id: number;
  batch_year: number;
  row_number: number | null;
  kl_pemda: string;
  kl_category: 'pemda' | 'vertikal';
  producer_unit: string;
  division: string | null;
  title: string;
  period: string | null;
  last_activity_year: number | null;
  collection_method: 1 | 2 | 3 | 4 | null;
  main_indicator: string | null;
  is_priority: boolean | null;
  data_utilization: 1 | 2 | 3 | null;
  active_2026: 'Ya' | 'Tidak' | 'Duplikat' | null;
  latest_year: number | null;
  planned_2027: boolean | null;
  romantik_pengajuan: boolean;
  romantik_rekomendasi: boolean;
  romantik_komitmen: boolean;
  romantik_progress: number;
  metadata_input: boolean;
  metadata_perinda: boolean;
  metadata_sirusa: boolean;
  metadata_progress: number;
  metadata_url: string | null;
  is_new_romantik: boolean;
  notes: string | null;
  sort_order: number;
  updated_by_name: string | null;
  updated_at: string | null;
}

export interface ApiSektoralActivitiesSummary {
  total_activities: number;
  effective_activities: number;
  duplicate_count: number;
  total_opd: number;
  pemda_count: number;
  vertikal_count: number;
  priority_count: number;
  priority_incomplete_count: number;
  planned_2027_yes: number;
  planned_2027_no: number;
  planned_2027_unset: number;
  romantik_done: number;
  romantik_progress: number;
  romantik_none: number;
  romantik_steps_done: number;
  romantik_steps_total: number;
  romantik_percent: number;
  metadata_done: number;
  metadata_progress: number;
  metadata_none: number;
  metadata_steps_done: number;
  metadata_steps_total: number;
  metadata_percent: number;
  metadata_with_link: number;
}

export interface ApiSektoralActivitiesResponse {
  batch_year: number;
  available_years: number[];
  summary: ApiSektoralActivitiesSummary;
  items: ApiSektoralActivity[];
}

export interface SektoralActivityPayload {
  batch_year?: number;
  row_number?: number | null;
  kl_pemda: string;
  kl_category?: 'pemda' | 'vertikal';
  producer_unit: string;
  division?: string | null;
  title: string;
  period?: string | null;
  last_activity_year?: number | null;
  collection_method?: 1 | 2 | 3 | 4 | null;
  main_indicator?: string | null;
  is_priority?: boolean | null;
  data_utilization?: 1 | 2 | 3 | null;
  active_2026?: 'Ya' | 'Tidak' | 'Duplikat' | null;
  latest_year?: number | null;
  planned_2027?: boolean | null;
  romantik_pengajuan?: boolean;
  romantik_rekomendasi?: boolean;
  romantik_komitmen?: boolean;
  metadata_input?: boolean;
  metadata_perinda?: boolean;
  metadata_sirusa?: boolean;
  metadata_url?: string | null;
  is_new_romantik?: boolean;
  notes?: string | null;
}

export interface ApiZiEvidence {
  id: number;
  zi_pillar_id: number;
  year: number;
  title: string;
  url: string | null;
  status: 'draft' | 'review' | 'final';
}

export interface ApiZiPillar {
  id: number;
  type: 'pemenuhan' | 'reform';
  name: string;
  sort_order: number;
  evidences: ApiZiEvidence[];
}

export interface ApiPartner {
  id: number;
  sobat_id: string;
  name: string;
  district: string | null;
  phone: string | null;
  is_active: boolean;
}

export interface ApiAward {
  id: number;
  employee_id: number;
  year: number;
  quarter: number;
  score: string | number | null;
  rank: number | null;
  employee?: { id: number; name: string; position?: string | null };
}

export interface ApiDisciplineRecord {
  id: number;
  employee_id: number;
  period: string;
  type: 'terlambat' | 'tidak_hadir' | 'pulang_cepat' | 'lainnya';
  minutes: number;
  notes: string | null;
  employee?: { id: number; name: string };
}

export interface ApiPpnpnEvaluation {
  id: number;
  employee_id: number;
  year: number;
  semester: number;
  scores: Record<string, number>;
  final_score: string | number | null;
  notes: string | null;
  employee?: { id: number; name: string };
}

export interface ApiEvaluationPeriod {
  id: number;
  name: string;
  year: number;
  opened_at: string;
  closed_at: string | null;
  is_open?: boolean;
  has_submitted?: boolean;
  responses_count?: number;
  avg_access?: number | null;
  avg_display?: number | null;
  avg_ease?: number | null;
  avg_editing?: number | null;
  avg_features?: number | null;
}

export interface ApiAdminUser {
  id: number;
  name?: string | null;
  nip?: string | null;
  nip_bps?: string | null;
  position?: string | null;
  division?: string | null;
  grade?: string | null;
  rank?: string | null;
  rank_grade?: string | null;
  status?: 'pns' | 'pppk' | 'ppnpn' | 'tenaga_ahli';
  phone?: string | null;
  email: string | null;
  personal_email?: string | null;
  bank_name?: string | null;
  bank_account_number?: string | null;
  official_vehicle?: string | null;
  vehicle_plate?: string | null;
  npwp?: string | null;
  nik?: string | null;
  tmt_bps_babar?: string | null;
  is_super_admin: boolean;
  is_head?: boolean;
  is_active: boolean;
  must_change_password: boolean;
  locked_until?: string | null;
  last_login_at?: string | null;
  employee?: {
    id: number;
    nip: string;
    nip_bps?: string | null;
    name: string;
    position: string | null;
    division?: string | null;
    grade?: string | null;
    rank?: string | null;
    status: string;
    phone?: string | null;
    personal_email?: string | null;
    bank_name?: string | null;
    bank_account_number?: string | null;
    official_vehicle?: string | null;
    vehicle_plate?: string | null;
    npwp?: string | null;
    nik?: string | null;
    tmt_bps_babar?: string | null;
  };
  teams?: Array<{
    id: number;
    code: string;
    name: string;
    role?: 'admin' | 'member';
    is_primary?: boolean;
    pivot?: { role: string; is_primary: boolean };
  }>;
}

export interface ApiImportBatch {
  id: number;
  filename: string;
  status: 'previewed' | 'applied' | 'failed';
  total_rows: number;
  new_count: number;
  updated_count: number;
  error_count: number;
  missing_count: number;
  errors?: Array<{ row: number; message: string }>;
  has_credentials?: boolean;
  created_at: string;
}

export interface ApiAdminTeam {
  id: number;
  code: string;
  name: string;
  sort_order: number;
}

export interface ApiActivityLog {
  id: number;
  action: string;
  subject_type: string | null;
  subject_id: number | null;
  ip: string | null;
  user_agent?: string | null;
  properties?: Record<string, unknown> | null;
  created_at: string;
  user?: { id: number; email: string | null; employee?: { name: string; nip?: string | null } };
}

export type ActivityTargetType = 'all' | 'all_teams' | 'team' | 'user';
export type ActivityPriority = 'normal' | 'tinggi' | 'mendesak';
export type ActivityStatus = 'open' | 'in_progress' | 'done';

export interface ApiActivityRecipient {
  id: number;
  recipient_type: 'user' | 'team';
  user_id: number | null;
  team_id: number | null;
  label: string;
  nip: string | null;
  position: string | null;
  team_name: string | null;
  status: ActivityStatus;
  progress_note: string | null;
  evidence_url: string | null;
  evidence_image_url?: string | null;
  revision_note: string | null;
  completed_by_name: string | null;
  completed_at: string | null;
  duration_seconds: number | null;
}

export interface ApiActivity {
  id: number;
  title: string;
  description: string | null;
  target_type: ActivityTargetType;
  target_team_id: number | null;
  target_team_ids?: number[];
  target_team: { id: number; code: string; name: string } | null;
  target_user_id: number | null;
  target_user_ids?: number[];
  target_user: { id: number; name: string; nip: string | null; position: string | null } | null;
  priority: ActivityPriority;
  status: ActivityStatus;
  closed_manually?: boolean;
  due_date: string | null;
  progress_note: string | null;
  evidence_url?: string | null;
  evidence_image_url?: string | null;
  completed_at: string | null;
  completed_by_name: string | null;
  creator_name: string;
  creator_position: string | null;
  recipients_total?: number;
  recipients_done?: number;
  recipients_in_progress?: number;
  recipients_open?: number;
  is_assigned_to_me: boolean;
  my_recipient?: ApiActivityRecipient | null;
  created_at: string;
  updated_at: string;
}

export interface ApiActivityMySummary {
  active_count: number;
  items: {
    id: number;
    title: string;
    priority: ActivityPriority;
    status: ActivityStatus;
    target_type: ActivityTargetType;
    target_team_name: string | null;
    due_date: string | null;
    creator_name: string;
  }[];
}

export interface ApiFastestCompletion {
  id: number;
  activity_id?: number;
  title: string;
  recipient_type?: 'user' | 'team';
  completed_by_name: string;
  completed_by_nip: string | null;
  completed_by_avatar_url?: string | null;
  target_team_name: string | null;
  progress_note?: string | null;
  evidence_url?: string | null;
  evidence_image_url?: string | null;
  duration_seconds: number;
  created_at: string | null;
  completed_at: string | null;
}

export interface ApiSocialSurveyStats {
  total_sls: number;
  total_target: number;
  total_realisasi: number;
  total_approved: number;
  completed_sls: number;
  percent_realisasi: number;
  percent_approved: number;
}

export interface ApiSocialSurvey {
  id: number;
  code: string;
  name: string;
  period: string | null;
  mode: 'simple' | 'fasih';
  description: string | null;
  is_active: boolean;
  sort_order: number;
  updated_at: string | null;
  stats?: ApiSocialSurveyStats;
}

export interface ApiSocialSurveyAssignment {
  id: number;
  social_survey_id: number;
  kecamatan: string;
  desa: string | null;
  sls_code: string | null;
  sls_name: string | null;
  nks: string | null;
  ppl_name: string;
  pml_name: string | null;
  target: number;
  realisasi: number;
  open_count: number;
  draft_count: number;
  submitted_count: number;
  rejected_count: number;
  approved_count: number;
  percent: number;
  percent_approved: number;
  notes: string | null;
  updated_at: string | null;
}

export interface ApiSocialSurveyDetailResponse {
  survey: ApiSocialSurvey;
  summary: {
    total_sls: number;
    total_target: number;
    total_realisasi: number;
    total_approved: number;
    percent_realisasi: number;
    percent_approved: number;
    completed_count: number;
    in_progress_count: number;
    not_started_count: number;
    by_kecamatan: Array<{
      kecamatan: string;
      sls_count: number;
      target: number;
      realisasi: number;
      approved: number;
      percent: number;
    }>;
    by_ppl: Array<{
      ppl_name: string;
      pml_name: string | null;
      kecamatan: string | null;
      sls_count: number;
      target: number;
      realisasi: number;
      approved: number;
      percent: number;
      percent_approved: number;
    }>;
  };
  assignments: ApiSocialSurveyAssignment[];
}
