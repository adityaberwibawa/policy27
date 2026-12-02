/* Copyright (c) 2026 Tim Pengembang Policy27. All Rights Reserved. */
import { marked } from 'marked';

/**
 * Utilitas ekspor dokumen Policy27. Seluruh proses berjalan di
 * sisi klien tanpa mengirim data ke server mana pun.
 */

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function slugify(value: string): string {
  const slug = value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return slug.length > 0 ? slug : 'policy27';
}

function fallbackCopy(text: string): boolean {
  if (typeof document === 'undefined') {
    return false;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';

  document.body.appendChild(textarea);

  try {
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

/**
 * Menyalin teks Markdown ke clipboard. Mengembalikan `true` bila
 * berhasil dan `false` bila ditolak atau tidak didukung peramban.
 */
export async function copyMarkdownToClipboard(
  markdown: string,
): Promise<boolean> {
  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.clipboard?.writeText === 'function'
  ) {
    try {
      await navigator.clipboard.writeText(markdown);
      return true;
    } catch {
      return fallbackCopy(markdown);
    }
  }

  return fallbackCopy(markdown);
}

/**
 * Menghasilkan file HTML5 mandiri dari Markdown dan memicu unduhan
 * di peramban pengguna.
 */
export function downloadAsHtml(markdown: string, appName: string): void {
  const htmlBody = marked.parse(markdown, { async: false });
  const safeAppName = escapeHtml(appName.trim());
  const documentTitle =
    safeAppName.length > 0
      ? `Kebijakan Privasi — ${safeAppName}`
      : 'Kebijakan Privasi';

  const html = `<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="generator" content="Policy27" />
    <title>${documentTitle}</title>
    <style>
      :root {
        color-scheme: light;
      }
      * {
        box-sizing: border-box;
      }
      body {
        margin: 0;
        padding: 2.5rem 1.25rem;
        background-color: #f8fafc;
        color: #1e293b;
        font-family: "Plus Jakarta Sans", ui-sans-serif, system-ui,
          -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        font-size: 16px;
        line-height: 1.7;
      }
      main {
        max-width: 800px;
        margin: 0 auto;
        padding: 2.5rem;
        background-color: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 0.75rem;
      }
      h1 {
        margin: 0 0 1rem;
        font-size: 1.75rem;
        line-height: 1.3;
        color: #0f172a;
      }
      h2 {
        margin: 2rem 0 0.75rem;
        padding-top: 1.25rem;
        border-top: 1px solid #e2e8f0;
        font-size: 1.2rem;
        line-height: 1.4;
        color: #0f172a;
      }
      h3 {
        margin: 1.25rem 0 0.5rem;
        font-size: 1.05rem;
        color: #1e293b;
      }
      p {
        margin: 0.75rem 0;
      }
      ul,
      ol {
        margin: 0.75rem 0;
        padding-left: 1.5rem;
      }
      li {
        margin: 0.35rem 0;
      }
      strong {
        color: #0f172a;
      }
      blockquote {
        margin: 1rem 0;
        padding: 0.75rem 1rem;
        border-left: 3px solid #6366f1;
        border-radius: 0 0.5rem 0.5rem 0;
        background-color: #f1f5f9;
        color: #334155;
      }
      blockquote p {
        margin: 0.25rem 0;
      }
      table {
        width: 100%;
        margin: 1rem 0;
        border-collapse: collapse;
        font-size: 0.9rem;
      }
      th,
      td {
        padding: 0.5rem 0.75rem;
        border: 1px solid #e2e8f0;
        text-align: left;
        vertical-align: top;
      }
      th {
        background-color: #f8fafc;
      }
      hr {
        margin: 1.5rem 0;
        border: 0;
        border-top: 1px solid #e2e8f0;
      }
      a {
        color: #4338ca;
      }
      @media print {
        body {
          padding: 0;
          background-color: #ffffff;
        }
        main {
          max-width: none;
          padding: 0;
          border: 0;
          border-radius: 0;
        }
        h2,
        h3 {
          break-after: avoid;
        }
        p,
        li {
          orphans: 3;
          widows: 3;
        }
      }
    </style>
  </head>
  <body>
    <main>
${htmlBody}
    </main>
  </body>
</html>
`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `kebijakan-privasi-${slugify(appName)}.html`;
  anchor.style.display = 'none';

  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Membuka dialog cetak peramban untuk menyimpan dokumen sebagai PDF.
 */
export function printDocument(): void {
  if (typeof window === 'undefined') {
    return;
  }

  window.print();
}
