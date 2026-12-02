# Policy27 — Generator Dokumen Kebijakan Privasi Berbasis UU PDP

**Policy27** adalah aplikasi web *client-side* berbasis *deterministic rule-based engine* yang membantu pengembang aplikasi, mahasiswa, dan pelaku UMKM menyusun draf dokumen **Kebijakan Privasi (*Privacy Policy*)** yang selaras dengan **Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)**.

## Fitur Utama
- **Wizard Audit Data 4 Langkah:** Panduan terstruktur mencakup identitas pengendali data, klasifikasi Data Pribadi Umum & Spesifik (Pasal 4 UU PDP), dasar & tujuan pemrosesan (Pasal 20), mitra pihak ketiga, masa retensi, serta keamanan informasi (Pasal 35 & 39).
- **Deterministic Rule-Based Engine:** Menyusun klausul hukum secara instan dan akurat tanpa bergantung pada API AI eksternal (*zero hallucination*).
- **Live Document Preview:** Pratinjau dokumen hukum secara waktu nyata (*real-time*) berdampingan dengan formulir pengisian.
- **Multi-Format Export:** Mendukung salin teks **Markdown**, unduh berkas **HTML** mandiri, dan cetak langsung ke **PDF** siap pakai.
- **100% Client-Side (Privacy by Design):** Tidak ada data pengguna yang dikirim atau disimpan ke server eksternal.

## Teknologi yang Digunakan
- **Framework:** Svelte 5 + TypeScript + Vite
- **Styling:** Tailwind CSS v4
- **Ikon & Tipografi:** Lucide Icons (`lucide-svelte`) & Plus Jakarta Sans (Google Fonts)

## Cara Menjalankan di Lokal
```bash
npm install
npm run dev
```

## Verifikasi Kualitas
```bash
npm run check
npm run build
```

## Lisensi
Seluruh dependensi langsung menggunakan lisensi permisif (**MIT / ISC / Apache-2.0**). Kode sumber dan dokumen Policy27 merupakan hak cipta Tim Pengembang Policy27 (2026).
