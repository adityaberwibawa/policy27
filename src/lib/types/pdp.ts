/* Copyright (c) 2026 Tim Pengembang Policy27. All Rights Reserved. */

export type EntityType = 'individu' | 'komunitas' | 'umkm';

export type RetentionPeriod =
  | 'immediate'
  | 'active_only'
  | '1_year'
  | '5_years';

export interface OptionItem {
  id: string;
  label: string;
  description: string;
  legalBasis?: string; // Referensi pasal UU PDP jika relevan
}

export interface PdpFormState {
  // Langkah 1: Identitas Pengendali Data Pribadi
  appName: string;
  appUrl: string;
  entityType: EntityType;
  controllerName: string;
  contactEmail: string;
  effectiveDate: string; // Format YYYY-MM-DD

  // Langkah 2: Klasifikasi Data Pribadi (Pasal 4 UU PDP)
  generalData: string[]; // ID dari GENERAL_DATA_OPTIONS
  specificData: string[]; // ID dari SPECIFIC_DATA_OPTIONS

  // Langkah 3: Dasar & Tujuan Pemrosesan (Pasal 20) serta Pihak Ketiga
  purposes: string[]; // ID dari PURPOSE_OPTIONS
  thirdParties: string[]; // ID dari THIRD_PARTY_OPTIONS

  // Langkah 4: Masa Retensi & Keamanan Data
  // (Pasal 16 ayat (2) huruf g, Pasal 35, dan Pasal 39 UU PDP)
  retentionPeriod: RetentionPeriod;
  securityMeasures: string[]; // ID dari SECURITY_OPTIONS
}
