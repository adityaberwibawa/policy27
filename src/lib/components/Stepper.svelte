<!-- Copyright (c) 2026 Tim Pengembang Policy27. All Rights Reserved. -->
<script lang="ts">
  import { Check } from 'lucide-svelte';

  interface StepDefinition {
    step: number;
    label: string;
  }

  interface Props {
    currentStep: number;
    completed: boolean[];
    onstep: (step: number) => void;
  }

  let { currentStep, completed, onstep }: Props = $props();

  const steps: StepDefinition[] = [
    { step: 1, label: 'Identitas' },
    { step: 2, label: 'Jenis Data' },
    { step: 3, label: 'Tujuan & Mitra' },
    { step: 4, label: 'Retensi & Keamanan' },
  ];

  function isCompleted(step: number): boolean {
    return completed[step - 1] === true;
  }
</script>

<nav aria-label="Tahap pengisian formulir" class="no-print">
  <ol class="grid grid-cols-4 gap-1.5 sm:gap-2">
    {#each steps as item (item.step)}
      {@const isActive = currentStep === item.step}
      {@const isDone = isCompleted(item.step)}
      <li>
        <button
          type="button"
          class="group flex h-full w-full flex-col items-center gap-1.5 rounded-xl border px-1 py-2.5 text-center transition focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 {isActive
            ? 'border-indigo-600 bg-indigo-50 shadow-sm'
            : isDone
              ? 'border-emerald-200 bg-emerald-50/60 hover:border-emerald-300'
              : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'}"
          aria-current={isActive ? 'step' : undefined}
          onclick={() => onstep(item.step)}
        >
          <span
            class="flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition {isActive
              ? 'border-indigo-700 bg-indigo-700 text-white'
              : isDone
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : 'border-slate-300 bg-white text-slate-500 group-hover:border-slate-400'}"
          >
            {#if isDone && !isActive}
              <Check class="size-4" aria-hidden="true" />
              <span class="sr-only">Selesai</span>
            {:else}
              {item.step}
            {/if}
          </span>
          <span
            class="block text-xs font-semibold leading-tight text-balance {isActive
              ? 'text-indigo-900'
              : isDone
                ? 'text-emerald-900'
                : 'text-slate-600'}"
          >
            {item.label}
          </span>
        </button>
      </li>
    {/each}
  </ol>
</nav>
