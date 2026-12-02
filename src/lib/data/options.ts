/* Copyright (c) 2026 Tim Pengembang Policy27. All Rights Reserved. */
import type { OptionItem } from '../types/pdp';

/**
 * Master data opsi formulir Policy27.
 * Seluruh redaksi mengacu pada Undang-Undang Nomor 27 Tahun 2022
 * tentang Pelindungan Data Pribadi (UU PDP).
 */

export const ENTITY_TYPE_OPTIONS: OptionItem[] = [
  {
    id: 'individu',
    label: 'Individu / Developer Mandiri',
    description:
      'Pengembang perorangan atau proyek independen yang mengelola layanan secara pribadi.',
    legalBasis: 'Pasal 4 ayat (3) UU PDP',
  },
  {
    id: 'komunitas',
    label: 'Komunitas / Organisasi Non-Profit',
    description:
      'Kelompok studi, organisasi kemahasiswaan, atau lembaga nirlaba yang mengelola data anggota.',
    legalBasis: 'Pasal 4 ayat (3) UU PDP',
  },
  {
    id: 'umkm',
    label: 'UMKM / Badan Usaha',
    description:
      'Pelaku usaha mikro, kecil, menengah, atau perusahaan komersial yang memproses data pelanggan.',
    legalBasis: 'Pasal 4 ayat (3) UU PDP',
  },
];

export const GENERAL_DATA_OPTIONS: OptionItem[] = [
  {
    id: 'full_name',
    label: 'Nama Lengkap',
    description:
      'Nama asli atau nama tampilan pengguna pada profil akun.',
    legalBasis: 'Pasal 4 ayat (3) huruf a',
  },
  {
    id: 'email',
    label: 'Alamat Email',
    description:
      'Digunakan untuk identifikasi akun, verifikasi, dan korespondensi.',
    legalBasis: 'Pasal 4 ayat (3) huruf f',
  },
  {
    id: 'phone',
    label: 'Nomor Telepon / WhatsApp',
    description:
      'Digunakan untuk otentikasi OTP atau komunikasi layanan.',
    legalBasis: 'Pasal 4 ayat (3) huruf f',
  },
  {
    id: 'address',
    label: 'Alamat Domisili / Pengiriman',
    description:
      'Alamat fisik untuk pengiriman barang atau penagihan.',
    legalBasis: 'Pasal 4 ayat (3) huruf f',
  },
  {
    id: 'device_ip',
    label: 'Alamat IP & Log Perangkat',
    description:
      'Informasi teknis seperti jenis peramban, sistem operasi, dan waktu akses.',
    legalBasis: 'Pasal 4 ayat (3) huruf f',
  },
  {
    id: 'cookies',
    label: 'Cookies & Data Sesi',
    description:
      'Penanda lokal di peramban untuk menjaga sesi masuk dan preferensi pengguna.',
    legalBasis: 'Pasal 4 ayat (3) huruf f',
  },
];

export const SPECIFIC_DATA_OPTIONS: OptionItem[] = [
  {
    id: 'financial',
    label: 'Data Keuangan Pribadi',
    description:
      'Informasi rekening bank, riwayat transaksi pembayaran, atau tagihan.',
    legalBasis: 'Pasal 4 ayat (2) huruf f',
  },
  {
    id: 'location_gps',
    label: 'Data Lokasi Presisi (GPS)',
    description:
      'Titik koordinat geografis secara waktu nyata (real-time).',
    legalBasis: 'Pasal 4 ayat (2)',
  },
  {
    id: 'biometric',
    label: 'Data Biometrik',
    description:
      'Sidik jari, pemindaian wajah, atau pengenalan suara untuk verifikasi identitas.',
    legalBasis: 'Pasal 4 ayat (2) huruf b',
  },
  {
    id: 'health',
    label: 'Data & Informasi Kesehatan',
    description:
      'Riwayat medis, kondisi fisik, atau catatan kebugaran pengguna.',
    legalBasis: 'Pasal 4 ayat (2) huruf a',
  },
  {
    id: 'children',
    label: 'Data Pribadi Anak',
    description:
      'Data milik pengguna di bawah usia dewasa yang memerlukan persetujuan orang tua/wali.',
    legalBasis: 'Pasal 4 ayat (2) huruf e dan Pasal 25',
  },
];

export const PURPOSE_OPTIONS: OptionItem[] = [
  {
    id: 'core_service',
    label: 'Penyediaan Layanan Utama',
    description:
      'Menjalankan fitur inti aplikasi sesuai perjanjian penggunaan layanan.',
    legalBasis: 'Pasal 20 ayat (2) huruf b',
  },
  {
    id: 'auth_security',
    label: 'Autentikasi & Keamanan Akun',
    description:
      'Memverifikasi identitas pengguna dan mencegah akses tidak sah.',
    legalBasis: 'Pasal 20 ayat (2) huruf a',
  },
  {
    id: 'transaction',
    label: 'Pemrosesan Transaksi & Pembayaran',
    description:
      'Menyelesaikan pesanan, penerbitan faktur, dan pencatatan pembukuan.',
    legalBasis: 'Pasal 20 ayat (2) huruf b dan c',
  },
  {
    id: 'analytics',
    label: 'Analitik & Peningkatan Kualitas Sistem',
    description:
      'Mengevaluasi performa teknis, perbaikan bug, dan pengembangan fitur.',
    legalBasis: 'Pasal 20 ayat (2) huruf a atau f',
  },
  {
    id: 'communication',
    label: 'Komunikasi Layanan & Dukungan Pengguna',
    description:
      'Mengirimkan pemberitahuan pembaruan sistem, status layanan, dan bantuan teknis.',
    legalBasis: 'Pasal 20 ayat (2) huruf a atau b',
  },
];

export const THIRD_PARTY_OPTIONS: OptionItem[] = [
  {
    id: 'cloud_infra',
    label: 'Penyedia Infrastruktur Cloud & Hosting',
    description:
      'Layanan server komputasi dan penyimpanan basis data terenkripsi.',
    legalBasis: 'Pasal 31 UU PDP',
  },
  {
    id: 'payment_gateway',
    label: 'Penyedia Gerbang Pembayaran (Payment Gateway)',
    description:
      'Mitra pemrosesan transaksi pembayaran digital tersertifikasi.',
    legalBasis: 'Pasal 31 UU PDP',
  },
  {
    id: 'analytics_service',
    label: 'Layanan Analitik & Pemantauan Trafik',
    description:
      'Alat ukur statistik penggunaan dan stabilitas aplikasi.',
    legalBasis: 'Pasal 31 UU PDP',
  },
  {
    id: 'messaging_api',
    label: 'Layanan Pengiriman Email / WhatsApp API',
    description:
      'Mitra infrastruktur pengiriman notifikasi transaksional.',
    legalBasis: 'Pasal 31 UU PDP',
  },
];

export const RETENTION_PERIOD_OPTIONS: OptionItem[] = [
  {
    id: 'immediate',
    label: 'Segera Dihapus Setelah Tujuan Tercapai',
    description:
      'Data dihapus otomatis begitu sesi atau transaksi selesai diproses.',
    legalBasis: 'Pasal 16 ayat (2) huruf g',
  },
  {
    id: 'active_only',
    label: 'Selama Akun Pengguna Aktif',
    description:
      'Data disimpan selama pengguna terdaftar dan dihapus maksimal 30 hari setelah permintaan penghapusan akun.',
    legalBasis: 'Pasal 16 ayat (2) huruf g',
  },
  {
    id: '1_year',
    label: '1 (Satu) Tahun Setelah Aktivitas Terakhir',
    description:
      'Data diarsipkan secara aman selama 12 bulan untuk keperluan audit layanan sebelum dimusnahkan.',
    legalBasis: 'Pasal 16 ayat (2) huruf g',
  },
  {
    id: '5_years',
    label: '5 (Lima) Tahun Sesuai Ketentuan Perundang-undangan',
    description:
      'Khusus data transaksi keuangan/perpajakan sesuai kewajiban hukum yang berlaku di Indonesia.',
    legalBasis: 'Pasal 16 ayat (2) huruf g',
  },
];

export const SECURITY_OPTIONS: OptionItem[] = [
  {
    id: 'https_tls',
    label: 'Enkripsi Transmisi Data (HTTPS / TLS)',
    description:
      'Seluruh pertukaran data antara perangkat pengguna dan server dilindungi protokol enkripsi.',
    legalBasis: 'Pasal 35 dan Pasal 39 UU PDP',
  },
  {
    id: 'password_hashing',
    label: 'Hashing Kredensial Kata Sandi',
    description:
      'Kata sandi disimpan dalam bentuk sandi satu arah (cryptographic hash) dan tidak pernah disimpan dalam teks biasa.',
    legalBasis: 'Pasal 35 UU PDP',
  },
  {
    id: 'access_control',
    label: 'Pembatasan Hak Akses Internal (RBAC)',
    description:
      'Akses terhadap data pribadi dibatasi hanya kepada personel berwenang berdasarkan prinsip kebutuhan (least privilege).',
    legalBasis: 'Pasal 35 dan Pasal 39 UU PDP',
  },
  {
    id: 'encrypted_backup',
    label: 'Pencadangan Berkala Terenkripsi',
    description:
      'Salinan cadangan basis data dienkripsi untuk mencegah kehilangan atau kebocoran data.',
    legalBasis: 'Pasal 35 UU PDP',
  },
];
