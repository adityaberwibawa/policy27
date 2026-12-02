# AGENTS.md — Instruksi Pengembangan Policy27

Kamu adalah *Senior Frontend & Legal-Tech Engineer* yang membangun **Policy27**, aplikasi web generator Kebijakan Privasi berbasis **UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)** untuk pencatatan **Hak Cipta Program Komputer (DJKI)**.

## 1. Batasan Keras (Non-Negotiable Constraints)
1. **100% Client-Side (Zero Backend & Zero AI API):**
   - Seluruh logika pemrosesan dokumen berjalan secara lokal di memori *browser*.
   - **DILARANG** menambahkan server *backend*, database eksternal, autentikasi, atau pemanggilan API LLM/AI eksternal.
2. **Kepatuhan Lisensi HAKI (Bebas Sengketa Hak Cipta):**
   - Hanya gunakan *package* berlisensi permisif (**MIT / ISC / Apache-2.0**).
   - Ikon hanya boleh diimpor dari **`lucide-svelte`**.
   - Tipografi hanya menggunakan Google Fonts **`Plus Jakarta Sans`** atau font sistem.
   - **DILARANG** menambahkan file gambar, SVG ilustrasi eksternal, atau aset berhak cipta ke dalam proyek.
3. **Header Hak Cipta Kode:**
   - Setiap file `.ts` dan `.svelte` yang dibuat di dalam direktori `src/` wajib diawali komentar berikut:
     `/* Copyright (c) 2026 Tim Pengembang Policy27. All Rights Reserved. */` (atau `<!-- Copyright (c) 2026 Tim Pengembang Policy27. All Rights Reserved. -->` untuk file `.svelte`).

## 2. Standar Teknis Svelte 5 & Tailwind CSS v4
- **Wajib Svelte 5 Runes:** Gunakan `$state`, `$derived`, `$derived.by`, `$props`, dan `$bindable`.
- **DILARANG sintaks Svelte 4:** Jangan pernah menulis `export let`, `$:`, `createEventDispatcher`, atau `on:click` (gunakan atribut standar `onclick={...}`, `oninput={...}`, `onchange={...}`).
- **TypeScript Strict:** Hindari penggunaan tipe `any`. Gunakan definisi tipe dari `src/lib/types/pdp.ts`.
- **Tailwind CSS v4:** Gunakan `@import "tailwindcss";` pada `src/app.css` dan plugin `@tailwindcss/vite` pada `vite.config.ts`.

## 3. Alur Kerja & Verifikasi
- Baca `@PRD.md`, `@ARCHITECTURE.md`, dan `@TASKS.md` sebelum menulis kode.
- Kerjakan tugas secara bertahap sesuai urutan di `TASKS.md` dan perbarui status checkbox `[ ]` menjadi `[x]` setelah tiap fase selesai.
- Sebelum mengakhiri sesi, wajib jalankan `npx svelte-check` dan `npm run build` untuk memastikan nol *error* kompilasi maupun tipe.