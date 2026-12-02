# TASKS.md — Rencana Eksekusi Implementasi

## Fase 1: Inisialisasi Proyek & Konfigurasi Dasar
- [x] Inisialisasi proyek Vite + Svelte 5 + TypeScript (`npm create vite@latest . -- --template svelte-ts`).
- [x] Instal dependensi utama: `tailwindcss`, `@tailwindcss/vite`, `lucide-svelte`, dan `marked`.
- [x] Konfigurasikan `@tailwindcss/vite` di `vite.config.ts`.
- [x] Perbarui `index.html`: set `lang="id"`, judul `"Policy27 — Generator Kebijakan Privasi UU PDP"`, dan muat font Google Fonts `Plus Jakarta Sans`.
- [x] Siapkan `src/app.css` dengan `@import "tailwindcss";`, kelas tipografi dokumen `.legal-prose`, serta aturan `@media print`.

## Fase 2: Lapisan Tipe & Master Data UU PDP
- [x] Buat `src/lib/types/pdp.ts` sesuai spesifikasi Bagian 4 di `PRD.md`.
- [x] Buat `src/lib/data/options.ts` berisi seluruh array opsi (`ENTITY_TYPE_OPTIONS`, `GENERAL_DATA_OPTIONS`, `SPECIFIC_DATA_OPTIONS`, `PURPOSE_OPTIONS`, `THIRD_PARTY_OPTIONS`, `RETENTION_PERIOD_OPTIONS`, `SECURITY_OPTIONS`) lengkap dengan referensi pasal UU No. 27/2022.
- [x] Buat `src/lib/data/preset.ts` berisi `INITIAL_FORM_STATE` dan `SAMPLE_FORM_STATE` ("WarungKu POS").

## Fase 3: Mesin Generator & Utilitas Ekspor
- [x] Buat `src/lib/engine/generator.ts` dengan fungsi `generatePrivacyPolicy(state: PdpFormState): string` yang menghasilkan 8 pasal lengkap beserta aturan kondisional (Data Spesifik & Pihak Ketiga) dan *fallback* placeholder.
- [x] Buat `src/lib/engine/exporters.ts` dengan fungsi `copyMarkdownToClipboard` dan `downloadAsHtml`.

## Fase 4: Komponen Antarmuka (Svelte 5 Runes)
- [x] Buat `src/lib/components/Header.svelte` (branding, badge UU No. 27/2022, tombol `"Isi Contoh Data"`, dan tombol `"Reset"`).
- [x] Buat `src/lib/components/Stepper.svelte` (navigasi 4 langkah interaktif).
- [x] Buat `src/lib/components/StepForm.svelte` (form wizard 4 langkah dengan kartu pilihan interaktif, badge pasal UU PDP, dan tombol navigasi Sebelumnya/Selanjutnya).
- [x] Buat `src/lib/components/DocumentPreview.svelte` (toolbar ekspor dengan umpan balik `"Tersalin!"` dan kertas pratinjau dokumen).
- [x] Satukan seluruh komponen di `src/App.svelte` dengan layout *split-screen* pada desktop (`lg:grid-cols-12`) dan *tab switcher* pada perangkat mobile.

## Fase 5: Audit Kualitas & Kesiapan HAKI
- [x] Verifikasi seluruh file di `src/` memiliki komentar header hak cipta dan tidak ada aset eksternal berlisensi tertutup.
- [x] Jalankan `npx svelte-check` dan perbaiki jika ada peringatan atau galat tipe.
- [x] Jalankan `npm run build` dan pastikan *build* produksi berjalan bersih.

## Catatan Audit Fase 5
- `npx svelte-check`: **0 error, 0 warning**.
- `npm run build`: bundling produksi berhasil (`dist/`).
- Seluruh 12 file `.ts`/`.svelte` di `src/` memiliki header hak cipta; tidak ada `any`, `export let`, `$:`, `createEventDispatcher`, `on:click`, atau `console.log`.
- Uji mesin generator (state kosong, state contoh, ID tak dikenal, tanggal tidak valid, dan input berpotensi XSS): 8 pasal selalu dihasilkan, sanitasi bekerja, dan tidak ada `undefined`/`null`/`NaN`.
- Ekspor diuji di peramban: salin Markdown + umpan balik "Tersalin!", unduh `kebijakan-privasi-warungku-pos.html`, cetak/PDF, serta layout 360 px, 768 px, dan 1280 px tanpa *overflow* horizontal.
- Jaringan hanya memuat `localhost` dan Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`); tidak ada API backend, AI, telemetri, cookie, atau aset gambar.
- Seluruh dependensi **langsung** berlisensi MIT/ISC/Apache-2.0. Satu-satunya dependensi transitif non-permisif adalah `lightningcss` (MPL-2.0) yang merupakan *build tool* bawaan Tailwind CSS v4, dipakai tanpa modifikasi, dan tidak didistribusikan sebagai bagian dari kode aplikasi.
- Audit antislop tambahan (`anti-slop/audit-001-2026-12-02.md`) menemukan 6 temuan HIGH dan 6 MEDIUM; seluruhnya diperbaiki sesuai `anti-slop/fix-001-2026-12-02.md` (tap target 44 px, kursor pointer, kontras AA, satu `h1`, kontras non-teks, validasi nama aplikasi, ikon kontekstual, toolbar mobile satu baris, ukuran teks, hierarki kartu wizard, semantik tab desktop). Em dash pada judul dokumen dan `<title>` dipertahankan sesuai keputusan pemilik (override R-02 tercatat).
