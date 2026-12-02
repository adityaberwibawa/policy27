/* Copyright (c) 2026 Tim Pengembang Policy27. All Rights Reserved. */
import type { PdpFormState } from '../types/pdp';

/**
 * Mengembalikan tanggal hari ini dalam format YYYY-MM-DD berdasarkan
 * zona waktu lokal perangkat, sehingga tanggal tidak bergeser akibat UTC.
 */
function getTodayLocalISO(): string {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

export const INITIAL_FORM_STATE: PdpFormState = {
  appName: '',
  appUrl: '',
  entityType: 'individu',
  controllerName: '',
  contactEmail: '',
  effectiveDate: getTodayLocalISO(),
  generalData: [],
  specificData: [],
  purposes: [],
  thirdParties: [],
  retentionPeriod: 'active_only',
  securityMeasures: [],
};

export const SAMPLE_FORM_STATE: PdpFormState = {
  appName: 'WarungKu POS',
  appUrl: 'https://warungku-pos.id',
  entityType: 'umkm',
  controllerName: 'CV Digital Nusantara Mandiri',
  contactEmail: 'privasi@warungku-pos.id',
  effectiveDate: getTodayLocalISO(),
  generalData: ['full_name', 'email', 'phone', 'address', 'device_ip'],
  specificData: ['financial'],
  purposes: ['core_service', 'auth_security', 'transaction', 'communication'],
  thirdParties: ['cloud_infra', 'payment_gateway', 'messaging_api'],
  retentionPeriod: '5_years',
  securityMeasures: [
    'https_tls',
    'password_hashing',
    'access_control',
    'encrypted_backup',
  ],
};
