# ARCHITECTURE.md — Arsitektur Sistem Policy27

## 1. Pola Arsitektur
Aplikasi menggunakan pola **Unidirectional Reactive Data Flow** berbasis Svelte 5 Runes tanpa lapisan jaringan (*stateless client-side SPA*).

### Aliran Data Utama
1. **Inisialisasi State (`App.svelte`):** Menyimpan `formState = $state<PdpFormState>(structuredClone(INITIAL_FORM_STATE))` dan `currentStep = $state<number>(1)`.
2. **Mutasi Input (`StepForm.svelte`):** Komponen formulir menerima *binding* state (`$bindable()`) dan memperbarui properti `formState` secara langsung saat pengguna mengetik atau mencentang kartu opsi.
3. **Komputasi Dokumen (`generator.ts`):** `App.svelte` menghitung `generatedMarkdown = $derived(generatePrivacyPolicy(formState))`. Fungsi `generatePrivacyPolicy` bersifat *pure* dan deterministik—memetakan ID opsi ke pasal-pasal UU PDP.
4. **Rendering & Ekspor (`DocumentPreview.svelte` & `exporters.ts`):**
   - `marked.parse(generatedMarkdown)` mengubah teks Markdown menjadi HTML untuk dirender di area kertas `#printable-document`.
   - Modul `exporters.ts` menyediakan tiga jalur keluaran: salin teks Markdown mentah ke *clipboard*, unduh file `.html` mandiri dengan CSS tertanam, dan cetak kertas A4 via `window.print()`.

## 2. Kontrak Antar-Modul

| File / Modul | Tanggung Jawab Utama | Dependensi Internal |
| :--- | :--- | :--- |
| `src/lib/types/pdp.ts` | Mendefinisikan `EntityType`, `RetentionPeriod`, `OptionItem`, dan `PdpFormState`. | Tidak ada |
| `src/lib/data/options.ts` | Menyimpan master array opsi form beserta dasar hukum pasal UU No. 27/2022. | `pdp.ts` |
| `src/lib/data/preset.ts` | Menyediakan `INITIAL_FORM_STATE` (kosong) dan `SAMPLE_FORM_STATE` (`WarungKu POS`). | `pdp.ts` |
| `src/lib/engine/generator.ts` | Menyusun 8 pasal dokumen Kebijakan Privasi dengan logika kondisional. | `pdp.ts`, `options.ts` |
| `src/lib/engine/exporters.ts` | Menangani *clipboard copy* dan pembuatan file unduhan `.html` standalone. | `marked` |
| `src/lib/components/*` | Komponen UI modular (`Header`, `Stepper`, `StepForm`, `DocumentPreview`). | `pdp.ts`, `options.ts`, `exporters.ts` |
| `src/app.css` | Konfigurasi Tailwind v4, styling tipografi dokumen `.legal-prose`, dan `@media print`. | Tidak ada |

## 3. Spesifikasi Pipeline Cetak PDF (`@media print`)
Agar fitur **Cetak / Simpan PDF** menghasilkan dokumen hukum yang bersih tanpa potongan tampilan aplikasi:
- Semua elemen navigasi, formulir, dan tombol aksi diberi kelas `.no-print` dan diatur `display: none !important;` saat mode cetak aktif.
- Container utama (`html`, `body`, `#app`, dan wrapper split-screen) di-reset menjadi `height: auto !important; overflow: visible !important;` agar dokumen panjang dapat terbagi otomatis ke beberapa halaman A4.