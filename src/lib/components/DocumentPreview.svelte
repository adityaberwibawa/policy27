<!-- Copyright (c) 2026 Tim Pengembang Policy27. All Rights Reserved. -->
<script lang="ts">
  import {
    Check,
    Copy,
    FileCode,
    Printer,
    XCircle,
  } from 'lucide-svelte';
  import { marked } from 'marked';
  import {
    copyMarkdownToClipboard,
    downloadAsHtml,
    printDocument,
  } from '../engine/exporters';

  interface Props {
    markdown: string;
    appName: string;
  }

  let { markdown, appName }: Props = $props();

  type CopyStatus = 'idle' | 'copied' | 'failed';

  let copyStatus = $state<CopyStatus>('idle');
  let resetTimer: ReturnType<typeof setTimeout> | undefined = undefined;

  function demotePreviewHeadings(html: string): string {
    return html.replace(
      /<(\/?)h([1-3])>/g,
      (_match: string, slash: string, level: string) =>
        `<${slash}h${Number(level) + 1}>`,
    );
  }

  const htmlContent = $derived(
    demotePreviewHeadings(marked.parse(markdown, { async: false })),
  );

  $effect(() => {
    return () => {
      if (resetTimer !== undefined) {
        clearTimeout(resetTimer);
      }
    };
  });

  function scheduleStatusReset(): void {
    if (resetTimer !== undefined) {
      clearTimeout(resetTimer);
    }

    resetTimer = setTimeout(() => {
      copyStatus = 'idle';
      resetTimer = undefined;
    }, 2000);
  }

  async function handleCopy(): Promise<void> {
    const success = await copyMarkdownToClipboard(markdown);
    copyStatus = success ? 'copied' : 'failed';
    scheduleStatusReset();
  }

  function handleDownload(): void {
    downloadAsHtml(markdown, appName);
  }

  function handlePrint(): void {
    printDocument();
  }
</script>

<section class="preview-pane flex h-full min-h-0 flex-col bg-slate-50">
  <div
    class="no-print sticky top-0 z-20 shrink-0 border-b border-slate-200 bg-slate-50/95 px-4 py-3 backdrop-blur sm:px-6"
  >
    <div class="mx-auto flex max-w-[900px] flex-wrap items-center gap-2">
      <div class="mr-auto hidden items-center gap-2 sm:flex">
        <span
          class="flex size-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-indigo-700"
        >
          <FileCode class="size-4" aria-hidden="true" />
        </span>
        <div class="leading-tight">
          <p class="text-xs font-bold text-slate-900">Pratinjau Dokumen</p>
          <p class="text-xs font-medium text-slate-600">
            Diperbarui otomatis
          </p>
        </div>
      </div>

      <button
        type="button"
        class="inline-flex h-11 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold shadow-sm transition focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 sm:h-9 sm:px-3 {copyStatus ===
        'copied'
          ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
          : copyStatus === 'failed'
            ? 'border-rose-300 bg-rose-50 text-rose-700'
            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'}"
        onclick={handleCopy}
      >
        {#if copyStatus === 'copied'}
          <Check class="size-4" aria-hidden="true" />
          <span>Tersalin!</span>
        {:else if copyStatus === 'failed'}
          <XCircle class="size-4" aria-hidden="true" />
          <span>Gagal Menyalin</span>
        {:else}
          <Copy class="size-4" aria-hidden="true" />
          <span class="sm:hidden">
            Salin<span class="sr-only"> Markdown</span>
          </span>
          <span class="hidden sm:inline">Salin Markdown</span>
        {/if}
      </button>

      <button
        type="button"
        class="inline-flex h-11 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 sm:h-9 sm:px-3"
        onclick={handleDownload}
      >
        <FileCode class="size-4" aria-hidden="true" />
        <span class="sm:hidden">
          Unduh<span class="sr-only"> HTML</span>
        </span>
        <span class="hidden sm:inline">Unduh HTML</span>
      </button>

      <button
        type="button"
        class="inline-flex h-11 items-center gap-1.5 rounded-lg bg-slate-900 px-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 sm:h-9 sm:px-3"
        onclick={handlePrint}
      >
        <Printer class="size-4" aria-hidden="true" />
        <span class="sm:hidden">
          Cetak<span class="sr-only"> atau simpan PDF</span>
        </span>
        <span class="hidden sm:inline">Cetak / Simpan PDF</span>
      </button>
    </div>

    <p
      class="sr-only"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {copyStatus === 'copied'
        ? 'Markdown berhasil disalin ke clipboard.'
        : copyStatus === 'failed'
          ? 'Markdown gagal disalin. Silakan coba lagi.'
          : ''}
    </p>
  </div>

  <div class="preview-scroll min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-6 sm:py-6">
    <article
      id="printable-document"
      class="legal-prose mx-auto w-full max-w-[820px] rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10"
      aria-label="Pratinjau Kebijakan Privasi"
    >
      {@html htmlContent}
    </article>
  </div>
</section>
