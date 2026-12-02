# Product Requirements Document (PRD): Policy27

**Versi:** 1.1 (Production MVP — Siap Daftar HAKI DJKI)  
**Status:** Final  
**Nama Aplikasi:** Policy27 — Generator Dokumen Kebijakan Privasi Berbasis UU PDP  
**Kategori HAKI:** Hak Cipta — Program Komputer (Aplikasi Web)  
**Target Platform:** Web Browser (Desktop & Mobile Responsive, 100% Client-Side SPA)  
**Terakhir Diperbarui:** 2 Desember 2026

> Dokumen ini adalah acuan tunggal untuk ruang lingkup, model data, perilaku mesin generator, spesifikasi antarmuka, dan kriteria penerimaan Policy27. Seluruh implementasi wajib mengikuti ketentuan di sini.

---

## Daftar Isi

1. [Tujuan Produk & Konteks HAKI](#1-tujuan-produk--konteks-haki)
2. [Tech Stack & Aturan Coding](#2-tech-stack--aturan-coding)
3. [Struktur Direktori Proyek](#3-struktur-direktori-proyek)
4. [Spesifikasi Model Data](#4-spesifikasi-model-data)
5. [Master Data & Regulasi UU PDP](#5-master-data--regulasi-uu-pdp)
6. [Spesifikasi Mesin Generator](#6-spesifikasi-mesin-generator)
7. [Utilitas Ekspor & Cetak](#7-utilitas-ekspor--cetak)
8. [Antarmuka & Pengalaman Pengguna (UI/UX)](#8-antarmuka--pengalaman-pengguna-uiux)
9. [Rencana Eksekusi & Definition of Done](#9-rencana-eksekusi--definition-of-done)
10. [Risiko & Mitigasi](#10-risiko--mitigasi)
11. [Riwayat Revisi](#11-riwayat-revisi)

---

## 1. Tujuan Produk & Konteks HAKI

### 1.1 Ringkasan Sistem

**Policy27** adalah aplikasi web *client-side* berbasis **Deterministic Rule-Based Engine** yang membantu pengembang aplikasi, mahasiswa, dan pelaku UMKM di Indonesia menyusun draf dokumen **Kebijakan Privasi (*Privacy Policy*)** yang selaras dengan **Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)**.

Masalah yang diselesaikan:

- Penyusunan kebijakan privasi yang layak sering dianggap rumit dan membutuhkan biaya konsultan hukum.
- Banyak aplikasi kecil belum memiliki dokumen privasi yang memadai padahal mulai mengumpulkan data pribadi pengguna.
- Pengguna membutuhkan draf awal yang terstruktur, dapat langsung diedit, dan dapat diunduh tanpa mengirim data ke server mana pun.

### 1.2 Persona Pengguna

| Persona | Kebutuhan Utama | Nilai yang Diperoleh |
| :--- | :--- | :--- |
| **Developer mandiri / mahasiswa** | Dokumen privasi untuk proyek tugas, portofolio, atau aplikasi rintisan tanpa anggaran hukum. | Draf terstruktur dalam hitungan menit, dapat disalin sebagai Markdown atau diunduh sebagai HTML. |
| **Pelaku UMKM / badan usaha** | Dokumen privasi untuk situs/aplikasi yang memakai pembayaran, pengiriman, dan layanan pihak ketiga. | Klausul data umum/spesifik, pihak ketiga, retensi, dan keamanan yang relevan dengan operasional usaha. |
| **Komunitas / organisasi non-profit** | Transparansi pengelolaan data anggota dan peserta kegiatan. | Formulir sederhana dengan bahasa hukum yang mudah dipahami dan dapat disesuaikan. |

### 1.3 Prinsip Arsitektur & Kepatuhan HAKI (DJKI)

Agen pengembang **WAJIB** mematuhi batasan teknis berikut agar aplikasi memenuhi syarat pencatatan Hak Cipta Program Komputer:

1. **100% Client-Side (Zero Backend & Zero External AI API):** Seluruh pemrosesan logika berjalan secara lokal di memori *browser*. Dilarang menggunakan API LLM/AI eksternal, database eksternal, atau autentikasi server.
2. **Orisinalitas Logika:** Mesin generator ditulis sebagai fungsi TypeScript murni berbasis aturan kondisional (*rule-based templating*), bukan sekadar menyalin templat statis.
3. **Kepatuhan Lisensi Aset (100% Bebas Royalti/Open-Source):**
   - Library pihak ketiga hanya boleh berlisensi permisif (**MIT / ISC / Apache-2.0**).
   - Ikon hanya boleh menggunakan **`lucide-svelte`** (lisensi ISC).
   - Tipografi hanya menggunakan font sistem atau Google Fonts (**Inter** / **Plus Jakarta Sans**, lisensi SIL Open Font License).
   - Dilarang menyertakan file gambar/ilustrasi stok berhak cipta ke dalam repositori.
4. **Header Hak Cipta Kode:** Setiap file `.ts` dan `.svelte` yang dibuat di dalam `src/` wajib memiliki komentar header standar di baris paling atas.
5. **Tanpa Telemetri:** Aplikasi tidak boleh mengirim data formulir, analitik, atau *event* pelacakan ke pihak ketiga. Tidak ada cookie aplikasi dan tidak ada penyimpanan data pengguna di server.

### 1.4 Ruang Lingkup & Non-Goals

**Termasuk dalam ruang lingkup:**

- Formulir wizard 4 langkah untuk identitas, jenis data, tujuan/pihak ketiga, serta retensi/keamanan.
- Pratinjau dokumen Markdown secara *real-time*.
- Ekspor Markdown, unduh HTML mandiri, dan cetak/simpan PDF.
- Preset contoh data untuk demonstrasi dan pengambilan tangkapan layar.

**Tidak termasuk (Non-Goals):**

- Backend, basis data, autentikasi, atau penyimpanan awan.
- Integrasi LLM/AI generatif atau layanan pihak ketiga.
- Nasihat hukum otomatis, audit kepatuhan, atau jaminan bahwa dokumen final menggantikan kajian hukum profesional.
- Template kustom bebas, multi-bahasa, tanda tangan digital, atau alur persetujuan.
- Manajemen beberapa dokumen atau versi.

### 1.5 Definisi & Istilah

| Istilah | Definisi |
| :--- | :--- |
| **Data Pribadi** | Data tentang orang perseorangan yang teridentifikasi atau dapat diidentifikasi, baik langsung maupun tidak langsung. |
| **Subjek Data Pribadi** | Orang perseorangan yang pada dirinya melekat Data Pribadi. |
| **Pengendali Data Pribadi** | Pihak yang menentukan tujuan dan melakukan kendali atas pemrosesan Data Pribadi. |
| **Prosesor Data Pribadi** | Pihak yang memproses Data Pribadi atas nama Pengendali Data Pribadi. |
| **Data Pribadi Umum** | Data pribadi yang bersifat umum sebagaimana dimaksud Pasal 4 ayat (3) UU PDP. |
| **Data Pribadi Spesifik** | Data pribadi yang memerlukan perlindungan ekstra sebagaimana dimaksud Pasal 4 ayat (2) UU PDP. |
| **Retensi** | Jangka waktu penyimpanan Data Pribadi sebelum dihapus atau dimusnahkan. |

---

## 2. Tech Stack & Aturan Coding

### 2.1 Spesifikasi Teknis

| Lapisan | Teknologi | Lisensi | Catatan |
| :--- | :--- | :--- | :--- |
| Runtime & Bundler | Vite + TypeScript (Strict Mode) | MIT / Apache-2.0 | `npm run dev`, `npm run build`, `npm run check`. |
| UI Framework | **Svelte 5** | MIT | Wajib menggunakan Runes. |
| Styling | **Tailwind CSS v4** (`@tailwindcss/vite`) | MIT | Konfigurasi melalui CSS, bukan `tailwind.config.js` legacy. |
| Markdown Parser | `marked` | MIT | Untuk pratinjau HTML dan file unduhan `.html`. |
| Icons | `lucide-svelte` | ISC | Tidak boleh memakai ikon dari sumber lain. |
| Tipografi | Plus Jakarta Sans / font sistem | SIL OFL 1.1 | Dimuat via Google Fonts dengan `display=swap` dan *fallback* sistem. |
| Pemeriksaan Tipe | `svelte-check` | MIT | Wajib nol error dan nol warning. |

### 2.2 Aturan Ketat Sintaks Svelte 5 (Wajib Dipatuhi)

- **Gunakan Svelte 5 Runes sepenuhnya:** `$state`, `$derived`, `$derived.by`, `$props`, `$bindable`, dan `$effect`.
- **DILARANG menggunakan sintaks legacy Svelte 4:** Jangan gunakan `export let`, `$:`, `createEventDispatcher`, atau `on:click` (gunakan `onclick={...}`, `onchange={...}`, `oninput={...}`, dst.).
- Deklarasikan props dengan `interface Props` dan `let { ... }: Props = $props();`.
- Gunakan `$bindable()` hanya untuk state dua arah yang memang diperlukan (mis. `formState`).
- Gunakan `$derived` untuk nilai turunan murni dan `$effect` hanya untuk efek samping (mis. timer umpan balik tombol salin), bukan untuk menyalin state.
- `{@html ...}` hanya boleh dipakai untuk hasil `marked.parse()`. Jangan pernah memasukkan input pengguna mentah ke `{@html}`.

### 2.3 Aturan TypeScript & Kualitas Kode

- `strict: true` pada `tsconfig.json`; dilarang menggunakan tipe `any`.
- Seluruh field formulir dan opsi wajib menggunakan tipe dari `src/lib/types/pdp.ts`.
- Fungsi di `src/lib/engine/` harus **pure** dan deterministik: input sama menghasilkan output sama.
- Tidak ada `console.log` yang tertinggal di kode produksi.
- Tidak ada string placeholder yang tidak disengaja seperti `undefined`, `null`, atau `NaN` di dokumen hasil.
- Semua file di `src/` diawali header hak cipta yang ditentukan pada 2.4.

### 2.4 Header Hak Cipta Kode

Untuk file `.ts`:

```ts
/* Copyright (c) 2026 Tim Pengembang Policy27. All Rights Reserved. */
```

Untuk file `.svelte`:

```svelte
<!-- Copyright (c) 2026 Tim Pengembang Policy27. All Rights Reserved. -->
```

Header harus berada di baris paling atas, sebelum `import` atau `<script>`.

---

## 3. Struktur Direktori Proyek

```text
pdpgen-id/                            # root repositori (folder proyek saat ini)
├── index.html                        # Entry HTML + Google Fonts (Plus Jakarta Sans)
├── package.json
├── svelte.config.js
├── tsconfig.json
├── vite.config.ts                    # Konfigurasi Vite + Svelte + Tailwind v4
├── PRD.md                            # Dokumen spesifikasi ini
├── ARCHITECTURE.md                   # Kontrak arsitektur & aliran data
├── TASKS.md                          # Checklist eksekusi
└── src/
    ├── main.ts                       # Mount root Svelte 5 app
    ├── vite-env.d.ts
    ├── app.css                       # Tailwind v4 import + .legal-prose + @media print
    ├── App.svelte                    # Root layout (Header, Split-Screen Desktop, Tab Mobile)
    └── lib/
        ├── types/
        │   └── pdp.ts                # Seluruh TypeScript interfaces & union types
        ├── data/
        │   ├── options.ts            # Master data opsi & pemetaan pasal UU No. 27/2022
        │   └── preset.ts             # State awal kosong & preset contoh "WarungKu POS"
        ├── engine/
        │   ├── generator.ts          # Deterministic rule-based privacy policy engine
        │   └── exporters.ts          # Utilitas Copy Markdown, Download HTML, & Print PDF
        └── components/
            ├── Header.svelte         # Top bar, branding, tombol "Isi Contoh Data" & "Reset"
            ├── Stepper.svelte        # Navigasi progres 4 tahap pengisian formulir
            ├── StepForm.svelte       # Formulir wizard interaktif langkah 1 s.d. 4
            └── DocumentPreview.svelte # Panel pratinjau kertas dokumen & tombol export
```

Catatan:

- Folder `node_modules/` dan `dist/` tidak boleh di-commit.
- Jangan menambahkan folder aset gambar/ilustrasi. Ikon berasal dari `lucide-svelte`.
- File `src/app.css` menggunakan `@import "tailwindcss";` dan konfigurasi plugin `@tailwindcss/vite` di `vite.config.ts`.

---

## 4. Spesifikasi Model Data (src/lib/types/pdp.ts)

Buat definisi tipe berikut secara persis. Nama field dan nilai union tidak boleh diubah tanpa memperbarui dokumen ini.

```ts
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
  generalData: string[];  // ID dari GENERAL_DATA_OPTIONS
  specificData: string[]; // ID dari SPECIFIC_DATA_OPTIONS

  // Langkah 3: Dasar & Tujuan Pemrosesan (Pasal 20) serta Pihak Ketiga
  purposes: string[];     // ID dari PURPOSE_OPTIONS
  thirdParties: string[]; // ID dari THIRD_PARTY_OPTIONS

  // Langkah 4: Masa Retensi & Keamanan Data
  // (Pasal 16 ayat (2) huruf g, Pasal 35, dan Pasal 39 UU PDP)
  retentionPeriod: RetentionPeriod;
  securityMeasures: string[]; // ID dari SECURITY_OPTIONS
}
```

---

## 5. Spesifikasi Master Data & Regulasi UU PDP (src/lib/data/options.ts & preset.ts)

### 5.1 Master Opsi (src/lib/data/options.ts)

Sediakan konstanta array bertipe `OptionItem[]` dengan redaksi hukum Indonesia yang akurat. Setiap item wajib memiliki `id`, `label`, `description`, dan `legalBasis` bila relevan.

#### ENTITY_TYPE_OPTIONS

- **`individu` — Individu / Developer Mandiri:** Pengembang perorangan atau proyek independen.
- **`komunitas` — Komunitas / Organisasi Non-Profit:** Kelompok studi, organisasi kemahasiswaan, atau lembaga nirlaba.
- **`umkm` — UMKM / Badan Usaha:** Pelaku usaha mikro, kecil, menengah, atau perusahaan komersial.

#### GENERAL_DATA_OPTIONS

Mengacu Pasal 4 ayat (3) UU PDP — Data Pribadi Bersifat Umum.

- **`full_name` — Nama Lengkap:** Nama asli atau nama tampilan pengguna pada profil akun. *(Pasal 4 ayat (3) huruf a)*
- **`email` — Alamat Email:** Digunakan untuk identifikasi akun, verifikasi, dan korespondensi. *(Pasal 4 ayat (3) huruf f)*
- **`phone` — Nomor Telepon / WhatsApp:** Digunakan untuk otentikasi OTP atau komunikasi layanan. *(Pasal 4 ayat (3) huruf f)*
- **`address` — Alamat Domisili / Pengiriman:** Alamat fisik untuk pengiriman barang atau penagihan. *(Pasal 4 ayat (3) huruf f)*
- **`device_ip` — Alamat IP & Log Perangkat:** Informasi teknis seperti jenis peramban, sistem operasi, dan waktu akses. *(Pasal 4 ayat (3) huruf f)*
- **`cookies` — Cookies & Data Sesi:** Penanda lokal di peramban untuk menjaga sesi masuk dan preferensi pengguna. *(Pasal 4 ayat (3) huruf f)*

#### SPECIFIC_DATA_OPTIONS

Mengacu Pasal 4 ayat (2) UU PDP — Data Pribadi Bersifat Spesifik. Kategori ini memerlukan perlakuan dan pengamanan ekstra.

- **`financial` — Data Keuangan Pribadi:** Informasi rekening bank, riwayat transaksi pembayaran, atau tagihan. *(Pasal 4 ayat (2) huruf f)*
- **`location_gps` — Data Lokasi Presisi (GPS):** Titik koordinat geografis secara waktu nyata (*real-time*). *(Pasal 4 ayat (2))*
- **`biometric` — Data Biometrik:** Sidik jari, pemindaian wajah, atau pengenalan suara untuk verifikasi identitas. *(Pasal 4 ayat (2) huruf b)*
- **`health` — Data & Informasi Kesehatan:** Riwayat medis, kondisi fisik, atau catatan kebugaran pengguna. *(Pasal 4 ayat (2) huruf a)*
- **`children` — Data Pribadi Anak:** Data milik pengguna di bawah usia dewasa yang memerlukan persetujuan orang tua/wali. *(Pasal 4 ayat (2) huruf e dan Pasal 25)*

#### PURPOSE_OPTIONS

Mengacu Pasal 20 ayat (2) UU PDP.

- **`core_service` — Penyediaan Layanan Utama:** Menjalankan fitur inti aplikasi sesuai perjanjian penggunaan layanan. *(Pasal 20 ayat (2) huruf b)*
- **`auth_security` — Autentikasi & Keamanan Akun:** Memverifikasi identitas pengguna dan mencegah akses tidak sah. *(Pasal 20 ayat (2) huruf a)*
- **`transaction` — Pemrosesan Transaksi & Pembayaran:** Menyelesaikan pesanan, penerbitan faktur, dan pencatatan pembukuan. *(Pasal 20 ayat (2) huruf b dan c)*
- **`analytics` — Analitik & Peningkatan Kualitas Sistem:** Mengevaluasi performa teknis, perbaikan bug, dan pengembangan fitur. *(Pasal 20 ayat (2) huruf a atau f)*
- **`communication` — Komunikasi Layanan & Dukungan Pengguna:** Mengirimkan pemberitahuan pembaruan sistem, status layanan, dan bantuan teknis. *(Pasal 20 ayat (2) huruf a atau b)*

#### THIRD_PARTY_OPTIONS

Prosesor Data / Pihak Ketiga.

- **`cloud_infra` — Penyedia Infrastruktur Cloud & Hosting:** Layanan server komputasi dan penyimpanan basis data terenkripsi.
- **`payment_gateway` — Penyedia Gerbang Pembayaran (*Payment Gateway*):** Mitra pemrosesan transaksi pembayaran digital tersertifikasi.
- **`analytics_service` — Layanan Analitik & Pemantauan Trafik:** Alat ukur statistik penggunaan dan stabilitas aplikasi.
- **`messaging_api` — Layanan Pengiriman Email / WhatsApp API:** Mitra infrastruktur pengiriman notifikasi transaksional.

Seluruh pihak ketiga diperlakukan sebagai **Prosesor Data Pribadi** yang wajib terikat perjanjian kerahasiaan dan hanya memproses data sesuai instruksi Pengendali Data Pribadi.

#### RETENTION_PERIOD_OPTIONS

Mengacu prinsip pemusnahan setelah masa retensi berakhir pada Pasal 16 ayat (2) huruf g UU PDP, serta kewajiban keamanan pada Pasal 35 dan Pasal 39.

- **`immediate` — Segera Dihapus Setelah Tujuan Tercapai:** Data dihapus otomatis begitu sesi atau transaksi selesai diproses.
- **`active_only` — Selama Akun Pengguna Aktif:** Data disimpan selama pengguna terdaftar dan dihapus maksimal 30 hari setelah permintaan penghapusan akun.
- **`1_year` — 1 (Satu) Tahun Setelah Aktivitas Terakhir:** Data diarsipkan secara aman selama 12 bulan untuk keperluan audit layanan sebelum dimusnahkan.
- **`5_years` — 5 (Lima) Tahun Sesuai Ketentuan Perundang-undangan:** Khusus data transaksi keuangan/perpajakan sesuai kewajiban hukum yang berlaku di Indonesia.

#### SECURITY_OPTIONS

Mengacu Pasal 35 dan Pasal 39 UU PDP.

- **`https_tls` — Enkripsi Transmisi Data (HTTPS / TLS):** Seluruh pertukaran data antara perangkat pengguna dan server dilindungi protokol enkripsi.
- **`password_hashing` — Hashing Kredensial Kata Sandi:** Kata sandi disimpan dalam bentuk sandi satu arah (*cryptographic hash*) dan tidak pernah disimpan dalam teks biasa.
- **`access_control` — Pembatasan Hak Akses Internal (RBAC):** Akses terhadap data pribadi dibatasi hanya kepada personel berwenang berdasarkan prinsip kebutuhan (*least privilege*).
- **`encrypted_backup` — Pencadangan Berkala Terenkripsi:** Salinan cadangan basis data dienkripsi untuk mencegah kehilangan atau kebocoran data.

### 5.2 Preset Data (src/lib/data/preset.ts)

Gunakan helper tanggal lokal berikut agar tanggal tidak bergeser akibat UTC:

```ts
function getTodayLocalISO(): string {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}
```

#### INITIAL_FORM_STATE

Semua string kosong `""`, `entityType: 'individu'`, `effectiveDate` diisi `getTodayLocalISO()`, seluruh array kosong `[]`, dan `retentionPeriod: 'active_only'`.

```ts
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
```

#### SAMPLE_FORM_STATE

Digunakan oleh tombol **"Isi Contoh Data"** saat demo dan pengambilan tangkapan layar Manual Book HAKI.

```ts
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
```

Preset harus selalu berupa objek baru saat dimuat ke state agar tidak terjadi mutasi bersama:

```ts
formState = structuredClone(SAMPLE_FORM_STATE);
```

---

## 6. Spesifikasi Mesin Generator (src/lib/engine/generator.ts)

### 6.1 Kontrak Fungsi

```ts
export function generatePrivacyPolicy(state: PdpFormState): string;
```

Fungsi menyusun teks **Markdown** terstruktur secara deterministik dan tidak melakukan efek samping apa pun.

### 6.2 Aturan Umum

- **Deterministik:** Input yang sama selalu menghasilkan output yang sama.
- **Sanitasi input:** Semua nilai teks dari pengguna (`appName`, `appUrl`, `controllerName`, `contactEmail`) wajib di-*escape* terhadap entitas HTML dan karakter kontrol Markdown sebelum diinterpolasi. Ini mencegah HTML/script injection pada pratinjau `{@html}` dan file `.html` unduhan.
- **Trim:** Spasi di awal/akhir setiap input dihapus. String kosong dianggap tidak diisi.
- **Fallback:** Gunakan placeholder yang ditentukan di bawah, bukan `undefined`/`null`.
- **Resolusi opsi:** ID dipetakan ke label melalui konstanta di `options.ts`. ID yang tidak dikenal diabaikan.
- **Urutan:** Urutan item mengikuti urutan master data, bukan urutan klik pengguna.
- **Format tanggal:** Gunakan `Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })`. Jika tanggal tidak valid, gunakan `[Tanggal Berlaku]`.
- **Label entitas:** Petakan `entityType` ke label `ENTITY_TYPE_OPTIONS`.
- **Konsistensi:** Selalu hasilkan 8 pasal. Pasal tidak boleh hilang karena input kosong.
- **Baris baru:** Gunakan `\n`, tanpa spasi di akhir baris.

### 6.3 Header Dokumen

```markdown
# KEBIJAKAN PRIVASI — {appName}

**Tanggal Berlaku:** {tanggalIndonesia}  
**Pengendali Data Pribadi:** {controllerName} ({labelEntityType})  
**Platform / URL:** {appUrl}
```

Aturan:

- `appName` kosong → `[Nama Aplikasi]`.
- `controllerName` kosong → `[Nama Pengendali Data]`.
- `appUrl` kosong → `[URL / Paket Aplikasi]`.
- Contoh format tanggal: `2 Desember 2026`.

### 6.4 Pasal 1 — Pendahuluan & Komitmen Kepatuhan

Wajib menyatakan bahwa:

- Pengelola layanan bertindak sebagai **Pengendali Data Pribadi**.
- Pemrosesan tunduk pada **UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)**.
- Pengendali berkomitmen melindungi kerahasiaan, integritas, dan ketersediaan Data Pribadi milik **Subjek Data Pribadi**.
- Dokumen berlaku untuk platform/aplikasi yang disebutkan pada header.

### 6.5 Pasal 2 — Jenis Data Pribadi yang Dikumpulkan (Pasal 4 UU PDP)

#### 2.1 Data Pribadi Bersifat Umum

Render daftar berpoin berdasarkan item terpilih di `state.generalData`, dengan format:

```markdown
- **{label}** — {description}
```

Jika kosong, tampilkan catatan:

> Belum ada kategori Data Pribadi Umum yang dipilih.

#### 2.2 Data Pribadi Bersifat Spesifik (Kondisional)

Sub-pasal ini **hanya dirender** apabila `state.specificData.length > 0`.

Cantumkan daftar item terpilih disertai pernyataan bahwa pemrosesan Data Pribadi Spesifik dilakukan dengan tingkat pengamanan ekstra sesuai **Pasal 4 ayat (2) UU PDP**.

### 6.6 Pasal 3 — Dasar Hukum & Tujuan Pemrosesan Data (Pasal 20 UU PDP)

- Nyatakan bahwa pemrosesan dilakukan berdasarkan:
  - persetujuan yang sah secara eksplisit dari Subjek Data Pribadi; dan/atau
  - pemenuhan kewajiban perjanjian, kewajiban hukum, atau dasar lain yang sah sesuai **Pasal 20 ayat (2) UU PDP**.
- Render daftar tujuan dari `state.purposes`.
- Jika `state.purposes` kosong, tampilkan placeholder:

> Tujuan pemrosesan belum ditentukan.

### 6.7 Pasal 4 — Pengungkapan & Pemrosesan oleh Pihak Ketiga

**Jika `state.thirdParties.length === 0`:**

Tulis secara eksplisit bahwa Pengendali Data Pribadi tidak menjual, menyewakan, maupun membagikan Data Pribadi pengguna kepada pihak ketiga mana pun, kecuali diwajibkan oleh perintah pengadilan atau peraturan perundang-undangan.

**Jika `state.thirdParties.length > 0`:**

- Jelaskan bahwa Pengendali Data Pribadi dapat bekerja sama dengan **Prosesor Data Pribadi** yang terikat perjanjian kerahasiaan dan hanya memproses data sesuai instruksi.
- Rincikan daftar dari `state.thirdParties`.
- Nyatakan bahwa Pengendali tetap bertanggung jawab atas pemrosesan yang dilakukan oleh Prosesor.

### 6.8 Pasal 5 — Penyimpanan & Masa Retensi Data

- Jabarkan kebijakan durasi penyimpanan sesuai `state.retentionPeriod`.
- Jelaskan mekanisme penghapusan/pemusnahan setelah masa retensi berakhir atau setelah permintaan penghapusan yang sah.
- Rujuk prinsip **Pasal 16 ayat (2) huruf g UU PDP**: Data Pribadi dimusnahkan dan/atau dihapus setelah masa retensi berakhir atau berdasarkan permintaan Subjek Data Pribadi, kecuali ditentukan lain oleh peraturan perundang-undangan.

### 6.9 Pasal 6 — Keamanan & Pelindungan Data Pribadi (Pasal 35 & Pasal 39 UU PDP)

- Jabarkan langkah pengamanan teknis dan organisasional dari `state.securityMeasures`.
- Jika `state.securityMeasures` kosong, tampilkan pernyataan umum bahwa Pengendali menerapkan pengamanan teknis dan organisasional yang wajar.
- Tambahkan klausul kewajiban pemberitahuan tertulis paling lambat **3 x 24 jam** kepada Subjek Data Pribadi dan lembaga yang berwenang apabila terjadi kegagalan pelindungan data pribadi, sesuai **Pasal 46 ayat (1) UU PDP**.

### 6.10 Pasal 7 — Hak-Hak Subjek Data Pribadi (Pasal 5 s.d. Pasal 13 UU PDP)

Wajib memuat **minimal 6 hak utama** berikut secara baku:

1. Hak mendapatkan informasi tentang kejelasan identitas, dasar kepentingan hukum, tujuan permintaan, dan akuntabilitas pihak yang meminta Data Pribadi **(Pasal 5)**.
2. Hak melengkapi, memperbarui, dan/atau memperbaiki kesalahan dan/atau ketidakakuratan Data Pribadi **(Pasal 6)**.
3. Hak mendapatkan akses dan memperoleh salinan Data Pribadi **(Pasal 7)**.
4. Hak mengakhiri pemrosesan, menghapus, dan/atau memusnahkan Data Pribadi **(Pasal 8)**.
5. Hak menarik kembali persetujuan pemrosesan Data Pribadi yang telah diberikan **(Pasal 9)**.
6. Hak mengajukan keberatan atas tindakan pengambilan keputusan yang hanya didasarkan pada pemrosesan secara otomatis, termasuk pemrofilan **(Pasal 10)**.

Secara opsional, generator dapat menambahkan hak menunda/membatasi pemrosesan (Pasal 11), hak menggugat dan menerima ganti rugi (Pasal 12), serta hak portabilitas data (Pasal 13). Keenam hak di atas tetap wajib ada.

### 6.11 Pasal 8 — Kontak Pengendali Data & Penafian

- Cantumkan alamat email resmi pengaduan/permintaan hak Subjek Data Pribadi:

```markdown
{contactEmail}
```

Jika kosong, gunakan `[Email Kontak Privasi]`.

- Tambahkan kutipan penafian menggunakan blockquote (`>`):

> Dokumen ini disusun menggunakan sistem **Policy27** sebagai draf awal kepatuhan teknis terhadap **UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi** dan dapat disesuaikan lebih lanjut sesuai kebutuhan operasional serta kajian hukum.

### 6.12 Matriks Perilaku Kondisional

| Kondisi | Perilaku Output |
| :--- | :--- |
| `appName` kosong | Judul memakai `[Nama Aplikasi]`. |
| `controllerName` kosong | Metadata memakai `[Nama Pengendali Data]`. |
| `appUrl` kosong | Metadata memakai `[URL / Paket Aplikasi]`. |
| `contactEmail` kosong | Pasal 8 memakai `[Email Kontak Privasi]`. |
| `generalData` kosong | Catatan "Belum ada kategori Data Pribadi Umum yang dipilih." |
| `specificData` kosong | Sub-pasal 2.2 tidak dirender sama sekali. |
| `purposes` kosong | Placeholder "Tujuan pemrosesan belum ditentukan." |
| `thirdParties` kosong | Pernyataan tidak menjual/menyewakan/membagikan data. |
| `securityMeasures` kosong | Pernyataan pengamanan teknis dan organisasional yang wajar. |
| `effectiveDate` tidak valid | `[Tanggal Berlaku]`. |
| ID opsi tidak dikenal | Diabaikan, tidak menyebabkan error. |

---

## 7. Utilitas Ekspor & Cetak (src/lib/engine/exporters.ts)

### 7.1 API

```ts
export async function copyMarkdownToClipboard(markdown: string): Promise<boolean>;
export function downloadAsHtml(markdown: string, appName: string): void;
export function printDocument(): void;
```

### 7.2 Salin Markdown

- Gunakan `navigator.clipboard.writeText(markdown)`.
- Jika API tidak tersedia atau ditolak, gunakan *fallback* `document.execCommand('copy')` dengan elemen `<textarea>` sementara.
- Kembalikan `true` bila berhasil dan `false` bila gagal.
- Jangan melempar error ke UI tanpa penanganan; tampilkan umpan balik gagal bila perlu.

### 7.3 Unduh HTML

- Konversi Markdown dengan `marked.parse(markdown, { async: false })`.
- Bungkus hasil dalam template **HTML5 valid** yang mandiri:
  - `<!doctype html>`, `lang="id"`, `meta charset="utf-8"`, `meta viewport`.
  - `<title>Kebijakan Privasi — {appName}</title>` dengan `appName` di-*escape*.
  - CSS inline: font sans-serif (Plus Jakarta Sans dengan *fallback* sistem), `max-width: 800px`, margin rapi, warna teks `#1e293b`, `line-height: 1.7`, garis batas antar-pasal, tabel dan blockquote yang terbaca.
- Nama file: `kebijakan-privasi-${slugifiedAppName}.html`.
- Aturan slug: huruf kecil, spasi/karakter non-alfanumerik menjadi `-`, hilangkan `-` di awal/akhir, dan gunakan `pdpgen-id` bila hasil kosong.
- Picu unduhan melalui `Blob`, `URL.createObjectURL`, elemen `<a download>`, lalu `URL.revokeObjectURL`.

### 7.4 Cetak / Simpan PDF

- `printDocument()` memanggil `window.print()`.
- Gaya cetak diatur di `src/app.css` melalui `@media print` dan `@page`.

---

## 8. Spesifikasi Antarmuka & Pengalaman Pengguna (UI/UX)

### 8.1 Palet Warna & Gaya Visual

Tema: **Clean Legal-Tech / Institutional Modern**.

| Token | Nilai | Penggunaan |
| :--- | :--- | :--- |
| Latar aplikasi | `bg-slate-50` | Kanvas utama. |
| Permukaan | `bg-white` | Kartu, panel, kertas dokumen. |
| Border | `border-slate-200` | Pemisah halus. |
| Aksen utama | `indigo-700` / `slate-900` | Tombol utama, state aktif, judul. |
| Teks utama | `slate-900` | Isi dan judul. |
| Teks sekunder | `slate-500` | Deskripsi dan metadata. |
| Peringatan data spesifik | `amber-50` / `amber-700` | Kartu Data Pribadi Spesifik. |
| Radius | `rounded-xl` | Kartu dan kertas. |

Tipografi: **Plus Jakarta Sans** untuk antarmuka dan dokumen pratinjau, dengan *fallback* `ui-sans-serif, system-ui, sans-serif`.

### 8.2 Layout Responsif (src/App.svelte)

**Header (`Header.svelte`):**

- Tinggi `h-16` (64 px), `border-b`, latar putih, posisi *sticky* di atas.
- Kiri: ikon `ShieldCheck` dari `lucide-svelte`, judul **Policy27**, dan badge **UU No. 27/2022 (UU PDP)**.
- Kanan: tombol **"Isi Contoh Data"** (memuat `SAMPLE_FORM_STATE`) dan tombol **"Reset"** (memuat `INITIAL_FORM_STATE`), dengan konfirmasi bila form sudah berisi data.

**Desktop (`lg` ke atas):**

- Grid 12 kolom, tinggi `calc(100dvh - 4rem)`.
- Kolom kiri `lg:col-span-5`: area konfigurasi dengan *scroll* independen, berisi `Stepper.svelte` di atas dan `StepForm.svelte` di bawahnya.
- Kolom kanan `lg:col-span-7`: area `DocumentPreview.svelte` dengan *scroll* independen, toolbar aksi *sticky* di atas, dan lembar kertas di tengah.
- Gunakan `overflow-y-auto` pada masing-masing kolom, bukan pada `body`, agar header tetap terlihat.
- Sediakan *fallback* `100vh` sebelum `100dvh` untuk peramban lama.

**Mobile & Tablet (di bawah `lg`):**

- Tampilkan *segmented tab switcher* di bawah header:
  - `1. Edit Formulir`
  - `2. Pratinjau Dokumen`
- Hanya satu panel yang terlihat pada satu waktu.
- Tombol **"Lihat Pratinjau"** pada langkah 4 memindahkan pengguna ke tab pratinjau.
- Toolbar pratinjau tidak boleh menutupi konten saat *scroll*.

### 8.3 Detail Komponen Form (Stepper.svelte & StepForm.svelte)

**Stepper:** 4 tombol tahap yang interaktif dan dapat diklik untuk melompat antar-langkah:

1. Identitas
2. Jenis Data
3. Tujuan & Mitra
4. Retensi & Keamanan

State visual: aktif, selesai, dan belum diisi. Gunakan `aria-current="step"` untuk tahap aktif.

**Langkah 1 — Identitas:**

- `appName` (wajib), `appUrl`, `entityType` (radio card), `controllerName`, `contactEmail` (tipe `email`), `effectiveDate` (tipe `date`).

**Langkah 2 — Jenis Data:**

- `generalData` (checkbox cards) dari `GENERAL_DATA_OPTIONS`.
- `specificData` (checkbox cards) dari `SPECIFIC_DATA_OPTIONS`, dengan aksen amber dan badge pasal.

**Langkah 3 — Tujuan & Mitra:**

- `purposes` (checkbox cards) dari `PURPOSE_OPTIONS`.
- `thirdParties` (checkbox cards) dari `THIRD_PARTY_OPTIONS`.

**Langkah 4 — Retensi & Keamanan:**

- `retentionPeriod` (radio cards) dari `RETENTION_PERIOD_OPTIONS`.
- `securityMeasures` (checkbox cards) dari `SECURITY_OPTIONS`.

**Kartu pilihan:**

- Gunakan `<label>` yang membungkus input asli (checkbox/radio), bukan sekadar `<div>` yang dapat diklik.
- Tampilkan `label`, `description`, dan badge kecil referensi pasal UU PDP.
- Bedakan state terpilih dengan border, latar, dan ikon centang, bukan hanya warna.
- Sembunyikan input asli secara visual dengan `sr-only` dan berikan `focus-visible` ring pada kartu.

**Navigasi bawah form:**

- Tombol **"← Sebelumnya"** nonaktif pada Langkah 1.
- Tombol **"Selanjutnya →"** pindah ke langkah berikutnya.
- Pada Langkah 4, tombol berubah menjadi indikator selesai atau tombol **"Lihat Pratinjau"** di mobile.

### 8.4 Detail Panel Pratinjau (DocumentPreview.svelte)

**Toolbar aksi:**

- **Salin Markdown:** berubah menjadi ikon centang hijau + teks **"Tersalin!"** selama 2 detik setelah berhasil. Gunakan `aria-live="polite"` dan bersihkan timer saat komponen dibongkar.
- **Unduh HTML:** ikon `FileCode` / `Download`.
- **Cetak / Simpan PDF:** ikon `Printer`, tombol utama berwarna gelap/aksen.

**Area kertas dokumen (`#printable-document`):**

- Tampilan menyerupai lembar A4: `bg-white shadow-sm border border-slate-200 rounded-xl p-6 sm:p-10`.
- Lebar maksimum `max-w-[820px]`, di tengah.
- Render `marked.parse(generatedMarkdown)` dengan `{@html ...}`.
- Gunakan kelas `.legal-prose` untuk tipografi `h1`, `h2`, `h3`, `p`, `ul`, `ol`, `li`, `blockquote`, `strong`, `table`.
- Jangan menambahkan tombol aksi di dalam area cetak.

### 8.5 Aturan Cetak PDF (src/app.css — @media print)

- Sembunyikan seluruh elemen `.no-print`: header, tab switcher mobile, kolom formulir, toolbar ekspor, dan tombol navigasi.
- Reset `height`, `overflow`, `background`, `padding`, dan `box-shadow` pada `html`, `body`, `#app`, serta wrapper split-screen agar `#printable-document` tercetak penuh.
- Gunakan `@page { size: A4; margin: 18mm 16mm; }`.
- Pastikan dokumen panjang terbagi otomatis ke beberapa halaman (*multi-page print safe*).
- Hindari pemotongan judul di akhir halaman: `h2, h3 { break-after: avoid; }`.
- Atur `orphans: 3; widows: 3;` pada paragraf dan item daftar.
- Hilangkan border, shadow, dan radius kertas saat dicetak.

### 8.6 Aksesibilitas & Perilaku Tambahan

- Semua input memiliki `label` yang terhubung, atau `fieldset` + `legend` untuk kelompok.
- Tab switcher mobile menggunakan `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, dan navigasi keyboard.
- Semua tombol ikon memiliki `aria-label` atau teks yang terbaca pembaca layar.
- Kontras teks minimal memenuhi WCAG AA.
- Hormati `prefers-reduced-motion` untuk animasi transisi.
- Jangan memblokir zoom pada viewport mobile.
- Umpan balik "Tersalin!" harus dapat dibaca pembaca layar, bukan hanya perubahan visual.

---

## 9. Rencana Eksekusi & Definition of Done

### 9.1 Tahapan Eksekusi

1. **Setup Proyek:**
   - Inisialisasi Vite + Svelte 5 + TypeScript.
   - Pasang `tailwindcss`, `@tailwindcss/vite`, `lucide-svelte`, dan `marked`.
   - Konfigurasikan `vite.config.ts` dengan plugin Svelte dan Tailwind v4.
   - Set `index.html`: `lang="id"`, judul **"Policy27 — Generator Kebijakan Privasi UU PDP"**, dan font Plus Jakarta Sans.
   - Siapkan `src/app.css` dengan `@import "tailwindcss";`, `.legal-prose`, dan `@media print`.

2. **Layer Data & Tipe:**
   - Buat `src/lib/types/pdp.ts` sesuai Bagian 4.
   - Buat `src/lib/data/options.ts` sesuai Bagian 5.1.
   - Buat `src/lib/data/preset.ts` sesuai Bagian 5.2, termasuk helper tanggal lokal.

3. **Layer Engine:**
   - Implementasikan `generatePrivacyPolicy` di `src/lib/engine/generator.ts`.
   - Pastikan 8 pasal, seluruh aturan kondisional, sanitasi input, dan fallback berjalan akurat.
   - Implementasikan `src/lib/engine/exporters.ts`.

4. **Layer UI Komponen:**
   - Bangun `Header.svelte`, `Stepper.svelte`, `StepForm.svelte`, dan `DocumentPreview.svelte`.
   - Integrasikan di `App.svelte` dengan layout split-screen desktop dan tab switcher mobile.
   - Terapkan gaya cetak di `app.css`.

5. **Verifikasi Build & Kualitas:**
   - Jalankan `npm run check` (atau `npx svelte-check`) hingga 0 error dan 0 warning.
   - Jalankan `npm run build` hingga bundling produksi berhasil.

### 9.2 Checklist Definition of Done

- [ ] `npm run check` menghasilkan **0 error** dan **0 warning**.
- [ ] `npm run build` berhasil tanpa error.
- [ ] Tidak ada penggunaan `any`, `export let`, `$:`, `createEventDispatcher`, atau `on:click`.
- [ ] Seluruh file `.ts` dan `.svelte` di `src/` memiliki header hak cipta.
- [ ] Dokumen selalu memuat 8 pasal, baik pada state kosong maupun state contoh.
- [ ] Seluruh aturan kondisional pada 6.12 terverifikasi.
- [ ] Tidak ada `undefined`, `null`, atau `NaN` pada dokumen hasil.
- [ ] Tombol salin, unduh HTML, dan cetak PDF berfungsi.
- [ ] Layout responsif diuji pada lebar 360 px, 768 px, dan 1280 px.
- [ ] Cetak multi-halaman tidak terpotong dan elemen `.no-print` hilang.
- [ ] Tidak ada permintaan jaringan selain Google Fonts (dapat diverifikasi di DevTools).
- [ ] Tidak ada aset gambar/ilustrasi eksternal di repositori.
- [ ] Seluruh dependensi berlisensi MIT/ISC/Apache-2.0.

---

## 10. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
| :--- | :--- | :--- |
| Input pengguna mengandung HTML/script | XSS pada pratinjau atau file unduhan | Escape entitas HTML dan karakter Markdown sebelum interpolasi; `{@html}` hanya untuk output `marked`. |
| Tanggal bergeser satu hari | Tanggal berlaku salah | Gunakan helper tanggal lokal, bukan `toISOString()` langsung. |
| Clipboard ditolak peramban | Tombol salin gagal tanpa penjelasan | Sediakan *fallback* `execCommand` dan umpan balik gagal. |
| Cetak terpotong | Dokumen PDF tidak lengkap | Uji `@media print`, reset overflow/height, atur `@page` dan `break-after`. |
| Klaim hukum berlebihan | Pengguna menganggap dokumen final | Sertakan penafian bahwa ini draf awal, bukan nasihat hukum. |
| Lisensi dependensi berubah | Sengketa HAKI | Audit `package-lock.json` dan lisensi sebelum rilis. |
| Font Google Fonts memuat data eksternal | Bertentangan dengan ekspektasi privasi | Gunakan `display=swap`, *fallback* sistem, dan dokumentasikan; pertimbangkan *self-hosting* font berlisensi OFL bila diperlukan. |
| ID opsi tidak dikenal | Dokumen rusak/error | Abaikan ID tak dikenal dan pertahankan output valid. |

---

## 11. Riwayat Revisi

| Versi | Tanggal | Perubahan |
| :--- | :--- | :--- |
| 1.0 | — | Dokumen awal Production MVP. |
| 1.1 | 2 Desember 2026 | Perbaikan format Markdown (code fence, daftar, penomoran), konsistensi sitasi pasal, klarifikasi retensi pada Pasal 16 ayat (2) huruf g, aturan sanitasi input, helper tanggal lokal, spesifikasi layout 5/7, aksesibilitas, dan checklist Definition of Done. |
