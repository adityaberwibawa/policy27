<!-- Copyright (c) 2026 Tim Pengembang Policy27. All Rights Reserved. -->
<script lang="ts">
  import { ClipboardList, RotateCcw, ShieldCheck } from 'lucide-svelte';

  interface Props {
    hasData: boolean;
    onsample: () => void;
    onreset: () => void;
  }

  let { hasData, onsample, onreset }: Props = $props();

  function handleReset(): void {
    if (
      hasData &&
      !window.confirm(
        'Semua isian formulir akan dihapus dan dikembalikan ke kondisi awal. Lanjutkan?',
      )
    ) {
      return;
    }

    onreset();
  }
</script>

<header
  class="no-print sticky top-0 z-30 h-16 shrink-0 border-b border-slate-200 bg-white/95 backdrop-blur"
>
  <div
    class="mx-auto flex h-full max-w-[1800px] items-center justify-between gap-3 px-4 sm:px-6"
  >
    <div class="flex min-w-0 items-center gap-2.5">
      <span
        class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-indigo-700 text-white shadow-sm"
      >
        <ShieldCheck class="size-5" aria-hidden="true" />
      </span>
      <div class="min-w-0 leading-tight">
        <h1 class="truncate text-base font-extrabold tracking-tight text-slate-900">
          Policy27
        </h1>
        <p class="hidden text-xs font-medium text-slate-600 sm:block">
          Generator Kebijakan Privasi
        </p>
      </div>
      <span
        class="ml-1 hidden shrink-0 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-800 md:inline-flex"
      >
        UU No. 27/2022 · UU PDP
      </span>
    </div>

    <div class="flex shrink-0 items-center gap-2">
      <button
        type="button"
        class="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-800 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 sm:h-9 sm:min-w-0 sm:px-3"
        onclick={onsample}
      >
        <ClipboardList class="size-4" aria-hidden="true" />
        <span class="hidden sm:inline">Isi Contoh Data</span>
        <span class="sr-only sm:hidden">Isi Contoh Data</span>
      </button>
      <button
        type="button"
        class="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 sm:h-9 sm:min-w-0 sm:px-3"
        onclick={handleReset}
      >
        <RotateCcw class="size-4" aria-hidden="true" />
        <span class="hidden sm:inline">Reset</span>
        <span class="sr-only sm:hidden">Reset</span>
      </button>
    </div>
  </div>
</header>
