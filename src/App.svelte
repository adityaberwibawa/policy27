<!-- Copyright (c) 2026 Tim Pengembang Policy27. All Rights Reserved. -->
<script lang="ts">
  import { ListOrdered, Lock, PenLine } from 'lucide-svelte';
  import Header from './lib/components/Header.svelte';
  import Stepper from './lib/components/Stepper.svelte';
  import StepForm from './lib/components/StepForm.svelte';
  import DocumentPreview from './lib/components/DocumentPreview.svelte';
  import { generatePrivacyPolicy } from './lib/engine/generator';
  import {
    INITIAL_FORM_STATE,
    SAMPLE_FORM_STATE,
  } from './lib/data/preset';
  import type { PdpFormState } from './lib/types/pdp';

  type MobileTab = 'form' | 'preview';

  let formState = $state<PdpFormState>(
    structuredClone(INITIAL_FORM_STATE),
  );
  let currentStep = $state<number>(1);
  let mobileTab = $state<MobileTab>('form');
  let appNameError = $state<string | null>(null);
  let isDesktop = $state(false);

  const generatedMarkdown = $derived(generatePrivacyPolicy(formState));

  const hasData = $derived(
    JSON.stringify(formState) !== JSON.stringify(INITIAL_FORM_STATE),
  );

  const completedSteps = $derived<boolean[]>([
    formState.appName.trim().length > 0,
    formState.generalData.length > 0,
    formState.purposes.length > 0,
    formState.securityMeasures.length > 0,
  ]);

  $effect(() => {
    if (formState.appName.trim().length > 0) {
      appNameError = null;
    }
  });

  $effect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const sync = (): void => {
      isDesktop = query.matches;
    };

    sync();
    query.addEventListener('change', sync);

    return () => {
      query.removeEventListener('change', sync);
    };
  });

  function scrollFormToTop(): void {
    requestAnimationFrame(() => {
      document.getElementById('panel-form')?.scrollTo({ top: 0 });
    });
  }

  function goToStep(step: number): void {
    currentStep = Math.min(4, Math.max(1, step));
    scrollFormToTop();
  }

  function handleNext(): void {
    if (currentStep === 1 && formState.appName.trim().length === 0) {
      appNameError =
        'Isi nama aplikasi sebelum melanjutkan ke langkah berikutnya.';
      document.getElementById('appName')?.focus();
      return;
    }

    appNameError = null;
    goToStep(currentStep + 1);
  }

  function handlePrev(): void {
    goToStep(currentStep - 1);
  }

  function loadSample(): void {
    formState = structuredClone(SAMPLE_FORM_STATE);
    currentStep = 1;
    mobileTab = 'form';
    appNameError = null;
    scrollFormToTop();
  }

  function resetForm(): void {
    formState = structuredClone(INITIAL_FORM_STATE);
    currentStep = 1;
    mobileTab = 'form';
    appNameError = null;
    scrollFormToTop();
  }

  function showPreview(): void {
    mobileTab = 'preview';
  }

  function selectTab(tab: MobileTab): void {
    mobileTab = tab;
  }

  function handleTabKeydown(event: KeyboardEvent): void {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
      return;
    }

    event.preventDefault();
    const nextTab: MobileTab =
      mobileTab === 'form' ? 'preview' : 'form';
    mobileTab = nextTab;

    requestAnimationFrame(() => {
      document.getElementById(`tab-${nextTab}`)?.focus();
    });
  }
</script>

<div class="app-shell flex h-screen h-dvh flex-col overflow-hidden bg-slate-50">
  <Header {hasData} onsample={loadSample} onreset={resetForm} />

  <div class="no-print shrink-0 border-b border-slate-200 bg-white px-4 py-2 lg:hidden">
    <div
      role="tablist"
      aria-label="Pilih tampilan Policy27"
      class="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1"
    >
      <button
        id="tab-form"
        type="button"
        role="tab"
        aria-selected={mobileTab === 'form'}
        aria-controls="panel-form"
        tabindex={mobileTab === 'form' ? 0 : -1}
        class="flex h-11 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold leading-tight transition {mobileTab ===
        'form'
          ? 'bg-white text-indigo-800 shadow-sm'
          : 'text-slate-600 hover:text-slate-800'}"
        onclick={() => selectTab('form')}
        onkeydown={handleTabKeydown}
      >
        <PenLine class="size-4 shrink-0" aria-hidden="true" />
        1. Edit Formulir
      </button>
      <button
        id="tab-preview"
        type="button"
        role="tab"
        aria-selected={mobileTab === 'preview'}
        aria-controls="panel-preview"
        tabindex={mobileTab === 'preview' ? 0 : -1}
        class="flex h-11 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-semibold leading-tight transition {mobileTab ===
        'preview'
          ? 'bg-white text-indigo-800 shadow-sm'
          : 'text-slate-600 hover:text-slate-800'}"
        onclick={() => selectTab('preview')}
        onkeydown={handleTabKeydown}
      >
        <Lock class="size-4 shrink-0" aria-hidden="true" />
        2. Pratinjau Dokumen
      </button>
    </div>
  </div>

  <main class="app-main min-h-0 flex-1">
    <div class="split-screen flex h-full min-h-0 flex-col lg:grid lg:grid-cols-12">
      <div
        id="panel-form"
        role={isDesktop ? 'region' : 'tabpanel'}
        aria-labelledby={isDesktop ? undefined : 'tab-form'}
        aria-label={isDesktop ? 'Formulir penyusunan kebijakan privasi' : undefined}
        class="form-pane no-print min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6 lg:col-span-5 lg:h-full lg:flex-none lg:border-r lg:border-slate-200 {mobileTab ===
        'form'
          ? ''
          : 'hidden lg:block'}"
      >
        <div class="mx-auto w-full max-w-2xl">
          <div
            class="mb-4 flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
          >
            <span
              class="flex size-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-indigo-700"
            >
              <ListOrdered class="size-4" aria-hidden="true" />
            </span>
            <div class="min-w-0">
              <p class="text-xs font-bold text-slate-900">
                Wizard Penyusunan 4 Langkah
              </p>
              <p class="mt-0.5 text-xs leading-relaxed text-slate-600">
                Lengkapi isian berikut. Dokumen di sebelah kanan diperbarui
                secara langsung tanpa mengirim data ke server.
              </p>
            </div>
          </div>

          <Stepper
            {currentStep}
            completed={completedSteps}
            onstep={goToStep}
          />

          <StepForm
            bind:formState
            {currentStep}
            {appNameError}
            onprev={handlePrev}
            onnext={handleNext}
            onpreview={showPreview}
          />

          <p
            class="mt-6 flex items-center justify-center gap-1.5 pb-2 text-center text-xs font-medium text-slate-600"
          >
            <Lock class="size-3.5" aria-hidden="true" />
            100% client-side, tidak ada data yang dikirim atau disimpan di
            server.
          </p>
        </div>
      </div>

      <div
        id="panel-preview"
        role={isDesktop ? 'region' : 'tabpanel'}
        aria-labelledby={isDesktop ? undefined : 'tab-preview'}
        aria-label={isDesktop ? 'Pratinjau dokumen kebijakan privasi' : undefined}
        class="preview-pane min-h-0 flex-1 overflow-hidden lg:col-span-7 lg:h-full lg:flex-none {mobileTab ===
        'preview'
          ? ''
          : 'hidden lg:block'}"
      >
        <DocumentPreview
          markdown={generatedMarkdown}
          appName={formState.appName}
        />
      </div>
    </div>
  </main>
</div>
