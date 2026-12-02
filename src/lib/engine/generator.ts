/* Copyright (c) 2026 Tim Pengembang Policy27. All Rights Reserved. */
import {
  ENTITY_TYPE_OPTIONS,
  GENERAL_DATA_OPTIONS,
  PURPOSE_OPTIONS,
  RETENTION_PERIOD_OPTIONS,
  SECURITY_OPTIONS,
  SPECIFIC_DATA_OPTIONS,
  THIRD_PARTY_OPTIONS,
} from '../data/options';
import type { OptionItem, PdpFormState } from '../types/pdp';

/**
 * Mesin generator Kebijakan Privasi Policy27.
 *
 * Fungsi ini murni (pure) dan deterministik: state yang sama selalu
 * menghasilkan Markdown yang sama, tanpa efek samping dan tanpa akses
 * jaringan. Seluruh teks pengguna disanitasi sebelum diinterpolasi.
 */

const MARKDOWN_SPECIAL_CHARS = /([\\`*_\[\]~|])/g;
const CONTROL_CHARS = /[\u0000-\u001f\u007f]+/g;
const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

const FALLBACK_APP_NAME = '[Nama Aplikasi]';
const FALLBACK_CONTROLLER = '[Nama Pengendali Data]';
const FALLBACK_URL = '[URL / Paket Aplikasi]';
const FALLBACK_EMAIL = '[Email Kontak Privasi]';
const FALLBACK_DATE = '[Tanggal Berlaku]';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Membersihkan input teks pengguna: menghapus karakter kontrol,
 * merapikan spasi, serta meng-escape entitas HTML dan karakter
 * kontrol Markdown. String kosong dikembalikan sebagai string kosong.
 */
function sanitizeInline(raw: string): string {
  const normalized = raw
    .replace(CONTROL_CHARS, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (normalized.length === 0) {
    return '';
  }

  const escaped = escapeHtml(normalized);

  return escaped.replace(MARKDOWN_SPECIAL_CHARS, '\\$1');
}

function withFallback(raw: string, fallback: string): string {
  const sanitized = sanitizeInline(raw);
  return sanitized.length > 0 ? sanitized : fallback;
}

function formatEffectiveDate(raw: string): string {
  const match = DATE_PATTERN.exec(raw.trim());

  if (!match) {
    return FALLBACK_DATE;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);

  const isValidDate =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;

  if (!isValidDate) {
    return FALLBACK_DATE;
  }

  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/**
 * Memetakan ID terpilih ke master data. Urutan mengikuti master data
 * dan ID yang tidak dikenal otomatis diabaikan.
 */
function resolveOptions(
  selectedIds: string[],
  master: OptionItem[],
): OptionItem[] {
  return master.filter((item) => selectedIds.includes(item.id));
}

function getEntityLabel(state: PdpFormState): string {
  const entity = ENTITY_TYPE_OPTIONS.find(
    (item) => item.id === state.entityType,
  );

  return entity?.label ?? 'Individu / Developer Mandiri';
}

function getRetentionPeriod(state: PdpFormState): OptionItem {
  const retention = RETENTION_PERIOD_OPTIONS.find(
    (item) => item.id === state.retentionPeriod,
  );

  return (
    retention ?? {
      id: 'active_only',
      label: 'Selama Akun Pengguna Aktif',
      description:
        'Data disimpan selama pengguna terdaftar dan dihapus maksimal 30 hari setelah permintaan penghapusan akun.',
      legalBasis: 'Pasal 16 ayat (2) huruf g',
    }
  );
}

function renderOptionList(items: OptionItem[]): string[] {
  return items.map((item) => `- **${item.label}** — ${item.description}`);
}

/**
 * Menghasilkan dokumen Kebijakan Privasi berbahasa Indonesia dalam
 * format Markdown dengan 8 pasal yang selalu lengkap.
 */
export function generatePrivacyPolicy(state: PdpFormState): string {
  const appName = withFallback(state.appName, FALLBACK_APP_NAME);
  const appUrl = withFallback(state.appUrl, FALLBACK_URL);
  const controllerName = withFallback(
    state.controllerName,
    FALLBACK_CONTROLLER,
  );
  const contactEmail = withFallback(state.contactEmail, FALLBACK_EMAIL);
  const effectiveDate = formatEffectiveDate(state.effectiveDate);
  const entityLabel = getEntityLabel(state);

  const generalData = resolveOptions(
    state.generalData,
    GENERAL_DATA_OPTIONS,
  );
  const specificData = resolveOptions(
    state.specificData,
    SPECIFIC_DATA_OPTIONS,
  );
  const purposes = resolveOptions(state.purposes, PURPOSE_OPTIONS);
  const thirdParties = resolveOptions(
    state.thirdParties,
    THIRD_PARTY_OPTIONS,
  );
  const securityMeasures = resolveOptions(
    state.securityMeasures,
    SECURITY_OPTIONS,
  );
  const retention = getRetentionPeriod(state);

  const lines: string[] = [];

  // Header dokumen
  lines.push(`# KEBIJAKAN PRIVASI — ${appName}`);
  lines.push('');
  lines.push(`**Tanggal Berlaku:** ${effectiveDate}\\`);
  lines.push(`**Pengendali Data Pribadi:** ${controllerName} (${entityLabel})\\`);
  lines.push(`**Platform / URL:** ${appUrl}`);
  lines.push('');
  lines.push('---');
  lines.push('');

  // Pasal 1
  lines.push('## Pasal 1 — Pendahuluan & Komitmen Kepatuhan');
  lines.push('');
  lines.push(
    `Kebijakan Privasi ini diterbitkan oleh **${controllerName}** yang bertindak sebagai **Pengendali Data Pribadi** atas Data Pribadi yang dikumpulkan, disimpan, dan diproses melalui platform **${appName}** (${appUrl}).`,
  );
  lines.push('');
  lines.push(
    'Pengendali Data Pribadi berkomitmen untuk memproses Data Pribadi sesuai dengan **Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)** beserta seluruh peraturan pelaksanaannya. Setiap kegiatan pemrosesan dilaksanakan berdasarkan asas pelindungan data pribadi, termasuk pembatasan tujuan, minimalisasi data, transparansi, dan akuntabilitas.',
  );
  lines.push('');
  lines.push(
    'Pengendali Data Pribadi berkomitmen menjaga **kerahasiaan, integritas, dan ketersediaan** Data Pribadi milik Subjek Data Pribadi, serta memastikan bahwa setiap pemrosesan dilakukan secara sah dan dapat dipertanggungjawabkan.',
  );
  lines.push('');
  lines.push(
    `Kebijakan Privasi ini berlaku bagi seluruh Subjek Data Pribadi yang mengakses dan menggunakan layanan pada platform **${appName}**.`,
  );
  lines.push('');

  // Pasal 2
  lines.push(
    '## Pasal 2 — Jenis Data Pribadi yang Dikumpulkan (Pasal 4 UU PDP)',
  );
  lines.push('');
  lines.push(
    'Pengendali Data Pribadi mengklasifikasikan Data Pribadi yang diproses berdasarkan **Pasal 4 UU PDP**, yang membedakan Data Pribadi Bersifat Umum dan Data Pribadi Bersifat Spesifik.',
  );
  lines.push('');
  lines.push('### 2.1 Data Pribadi Bersifat Umum');
  lines.push('');
  lines.push(
    'Data Pribadi Bersifat Umum yang dapat dikumpulkan dan diproses meliputi:',
  );
  lines.push('');

  if (generalData.length > 0) {
    lines.push(...renderOptionList(generalData));
  } else {
    lines.push(
      '> Belum ada kategori Data Pribadi Umum yang dipilih.',
    );
  }

  lines.push('');

  if (specificData.length > 0) {
    lines.push('### 2.2 Data Pribadi Bersifat Spesifik');
    lines.push('');
    lines.push(
      'Pengendali Data Pribadi juga memproses Data Pribadi Bersifat Spesifik sebagaimana dimaksud **Pasal 4 ayat (2) UU PDP**. Kategori ini memerlukan perlakuan dan pengamanan ekstra, antara lain:',
    );
    lines.push('');
    lines.push(...renderOptionList(specificData));
    lines.push('');
    lines.push(
      'Setiap pemrosesan Data Pribadi Spesifik dilakukan hanya dengan persetujuan eksplisit dari Subjek Data Pribadi dan/atau dasar hukum lain yang sah, serta dilindungi dengan tingkat keamanan yang lebih tinggi.',
    );
    lines.push('');
  }

  // Pasal 3
  lines.push(
    '## Pasal 3 — Dasar Hukum & Tujuan Pemrosesan Data (Pasal 20 UU PDP)',
  );
  lines.push('');
  lines.push('Pemrosesan Data Pribadi dilakukan berdasarkan:');
  lines.push('');
  lines.push(
    '- persetujuan yang sah secara eksplisit dari Subjek Data Pribadi; dan/atau',
  );
  lines.push(
    '- pemenuhan kewajiban perjanjian, kewajiban hukum, atau dasar lain yang sah sesuai **Pasal 20 ayat (2) UU PDP**.',
  );
  lines.push('');
  lines.push('Tujuan pemrosesan Data Pribadi meliputi:');
  lines.push('');

  if (purposes.length > 0) {
    lines.push(...renderOptionList(purposes));
  } else {
    lines.push('> Tujuan pemrosesan belum ditentukan.');
  }

  lines.push('');

  // Pasal 4
  lines.push(
    '## Pasal 4 — Pengungkapan & Pemrosesan oleh Pihak Ketiga',
  );
  lines.push('');

  if (thirdParties.length === 0) {
    lines.push(
      'Pengendali Data Pribadi **tidak menjual, menyewakan, maupun membagikan** Data Pribadi pengguna kepada pihak ketiga mana pun. Pengungkapan Data Pribadi hanya dilakukan apabila diwajibkan oleh perintah pengadilan yang berkekuatan hukum tetap atau oleh peraturan perundang-undangan yang berlaku.',
    );
    lines.push('');
  } else {
    lines.push(
      'Pengendali Data Pribadi dapat bekerja sama dengan **Prosesor Data Pribadi** yang terikat perjanjian kerahasiaan dan hanya memproses Data Pribadi sesuai instruksi Pengendali Data Pribadi.',
    );
    lines.push('');
    lines.push('Pihak ketiga yang terlibat meliputi:');
    lines.push('');
    lines.push(...renderOptionList(thirdParties));
    lines.push('');
    lines.push(
      'Pengendali Data Pribadi tetap bertanggung jawab atas pemrosesan Data Pribadi yang dilakukan oleh Prosesor Data Pribadi, termasuk memastikan adanya kewajiban kontraktual untuk menjaga kerahasiaan dan keamanan Data Pribadi.',
    );
    lines.push('');
  }

  // Pasal 5
  lines.push('## Pasal 5 — Penyimpanan & Masa Retensi Data');
  lines.push('');
  lines.push(
    'Pengendali Data Pribadi menyimpan Data Pribadi hanya selama diperlukan untuk mencapai tujuan pemrosesan yang telah ditentukan. Masa retensi yang diterapkan adalah:',
  );
  lines.push('');
  lines.push(`**${retention.label}**`);
  lines.push('');
  lines.push(retention.description);
  lines.push('');
  lines.push(
    'Setelah masa retensi berakhir atau setelah permintaan penghapusan yang sah dari Subjek Data Pribadi diterima, Data Pribadi akan dihapus dan/atau dimusnahkan secara aman sehingga tidak dapat dipulihkan kembali, kecuali terdapat kewajiban hukum yang mengharuskan penyimpanan lebih lanjut.',
  );
  lines.push('');
  lines.push(
    '> Sesuai **Pasal 16 ayat (2) huruf g UU PDP**, Data Pribadi dimusnahkan dan/atau dihapus setelah masa retensi berakhir atau berdasarkan permintaan Subjek Data Pribadi, kecuali ditentukan lain oleh peraturan perundang-undangan.',
  );
  lines.push('');

  // Pasal 6
  lines.push(
    '## Pasal 6 — Keamanan & Pelindungan Data Pribadi (Pasal 35 & Pasal 39 UU PDP)',
  );
  lines.push('');

  if (securityMeasures.length > 0) {
    lines.push(
      'Dalam rangka melindungi Data Pribadi, Pengendali Data Pribadi menerapkan langkah pengamanan teknis dan organisasional sebagai berikut:',
    );
    lines.push('');
    lines.push(...renderOptionList(securityMeasures));
    lines.push('');
  } else {
    lines.push(
      'Pengendali Data Pribadi menerapkan pengamanan teknis dan organisasional yang wajar untuk melindungi Data Pribadi dari akses tidak sah, pengungkapan, perubahan, maupun pemusnahan yang tidak sah, sesuai **Pasal 35 dan Pasal 39 UU PDP**.',
    );
    lines.push('');
  }

  lines.push(
    'Dalam hal terjadi kegagalan pelindungan Data Pribadi, Pengendali Data Pribadi menyampaikan pemberitahuan tertulis paling lambat **3 x 24 (tiga kali dua puluh empat) jam** kepada Subjek Data Pribadi dan lembaga yang berwenang, sesuai **Pasal 46 ayat (1) UU PDP**.',
  );
  lines.push('');

  // Pasal 7
  lines.push(
    '## Pasal 7 — Hak-Hak Subjek Data Pribadi (Pasal 5 s.d. Pasal 13 UU PDP)',
  );
  lines.push('');
  lines.push(
    'Setiap Subjek Data Pribadi memiliki hak-hak berikut, yang dapat dilaksanakan sesuai dengan ketentuan UU PDP:',
  );
  lines.push('');
  lines.push(
    '1. Hak mendapatkan informasi tentang kejelasan identitas, dasar kepentingan hukum, tujuan permintaan, dan akuntabilitas pihak yang meminta Data Pribadi **(Pasal 5)**.',
  );
  lines.push(
    '2. Hak melengkapi, memperbarui, dan/atau memperbaiki kesalahan dan/atau ketidakakuratan Data Pribadi **(Pasal 6)**.',
  );
  lines.push(
    '3. Hak mendapatkan akses dan memperoleh salinan Data Pribadi **(Pasal 7)**.',
  );
  lines.push(
    '4. Hak mengakhiri pemrosesan, menghapus, dan/atau memusnahkan Data Pribadi **(Pasal 8)**.',
  );
  lines.push(
    '5. Hak menarik kembali persetujuan pemrosesan Data Pribadi yang telah diberikan **(Pasal 9)**.',
  );
  lines.push(
    '6. Hak mengajukan keberatan atas tindakan pengambilan keputusan yang hanya didasarkan pada pemrosesan secara otomatis, termasuk pemrofilan **(Pasal 10)**.',
  );
  lines.push(
    '7. Hak menunda atau membatasi pemrosesan Data Pribadi yang tidak sesuai dengan tujuan pemrosesan **(Pasal 11)**.',
  );
  lines.push(
    '8. Hak menggugat dan menerima ganti rugi atas pelanggaran pemrosesan Data Pribadi **(Pasal 12)**.',
  );
  lines.push(
    '9. Hak memperoleh dan/atau menggunakan Data Pribadi dalam bentuk yang umum digunakan dan dapat dibaca secara otomatis, termasuk untuk memindahkannya kepada pengendali lain **(Pasal 13)**.',
  );
  lines.push('');

  // Pasal 8
  lines.push('## Pasal 8 — Kontak Pengendali Data & Penafian');
  lines.push('');
  lines.push(
    'Untuk mengajukan pertanyaan, permintaan pelaksanaan hak Subjek Data Pribadi, atau pengaduan terkait pemrosesan Data Pribadi, silakan menghubungi Pengendali Data Pribadi melalui:',
  );
  lines.push('');
  lines.push(`**${contactEmail}**`);
  lines.push('');
  lines.push(
    'Pengendali Data Pribadi akan menindaklanjuti setiap permintaan yang sah dalam waktu yang wajar sesuai ketentuan UU PDP.',
  );
  lines.push('');
  lines.push(
    '> Dokumen ini disusun menggunakan sistem **Policy27** sebagai draf awal kepatuhan teknis terhadap **UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi** dan dapat disesuaikan lebih lanjut sesuai kebutuhan operasional serta kajian hukum.',
  );

  return lines.join('\n');
}
