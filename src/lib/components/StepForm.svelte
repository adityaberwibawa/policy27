<!-- Copyright (c) 2026 Tim Pengembang Policy27. All Rights Reserved. -->
<script lang="ts">
  import {
    AlertCircle,
    Building2,
    Check,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Eye,
    ShieldAlert,
    Target,
  } from 'lucide-svelte';
  import {
    ENTITY_TYPE_OPTIONS,
    GENERAL_DATA_OPTIONS,
    PURPOSE_OPTIONS,
    RETENTION_PERIOD_OPTIONS,
    SECURITY_OPTIONS,
    SPECIFIC_DATA_OPTIONS,
    THIRD_PARTY_OPTIONS,
  } from '../data/options';
  import type {
    OptionItem,
    PdpFormState,
    RetentionPeriod,
  } from '../types/pdp';

  interface Props {
    formState: PdpFormState;
    currentStep: number;
    appNameError: string | null;
    onprev: () => void;
    onnext: () => void;
    onpreview: () => void;
  }

  let {
    formState = $bindable(),
    currentStep,
    appNameError,
    onprev,
    onnext,
    onpreview,
  }: Props = $props();

  type Tone = 'indigo' | 'amber';

  const inputClass =
    'block w-full rounded-lg border border-slate-500 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-500 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/40';

  function toggleValue(list: string[], id: string): string[] {
    return list.includes(id)
      ? list.filter((value) => value !== id)
      : [...list, id];
  }

  function selectEntityType(id: string): void {
    formState.entityType =
      id === 'umkm' ? 'umkm' : id === 'komunitas' ? 'komunitas' : 'individu';
  }

  function selectRetentionPeriod(id: string): void {
    const value: RetentionPeriod =
      id === 'immediate' || id === '1_year' || id === '5_years'
        ? id
        : 'active_only';

    formState.retentionPeriod = value;
  }

  function cardClass(isChecked: boolean, tone: Tone): string {
    const base =
      'group relative flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-indigo-600 has-[:focus-visible]:ring-offset-2';

    if (isChecked) {
      return `${base} ${
        tone === 'amber'
          ? 'border-amber-500 bg-amber-50 shadow-sm'
          : 'border-indigo-600 bg-indigo-50 shadow-sm'
      }`;
    }

    return `${base} border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50`;
  }

  function indicatorClass(isChecked: boolean, tone: Tone): string {
    const base =
      'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition';

    if (isChecked) {
      return `${base} ${
        tone === 'amber'
          ? 'border-amber-600 bg-amber-600 text-white'
          : 'border-indigo-700 bg-indigo-700 text-white'
      }`;
    }

    return `${base} border-slate-500 bg-white text-transparent`;
  }

  function badgeClass(tone: Tone): string {
    return tone === 'amber'
      ? 'rounded-full border border-amber-300 bg-amber-100 px-2 py-0.5 text-xs font-semibold tracking-wide text-amber-800'
      : 'rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-xs font-semibold tracking-wide text-indigo-700';
  }
</script>

{#snippet optionCard(
  item: OptionItem,
  isChecked: boolean,
  inputType: 'checkbox' | 'radio',
  groupName: string,
  tone: Tone,
  onselect: () => void,
)}
  <label class={cardClass(isChecked, tone)}>
    <input
      type={inputType}
      name={groupName}
      value={item.id}
      class="sr-only"
      checked={isChecked}
      onchange={onselect}
    />
    <span class={indicatorClass(isChecked, tone)} aria-hidden="true">
      <Check class="size-3.5" strokeWidth={3} />
    </span>
    <span class="min-w-0 flex-1">
      <span class="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span class="text-sm font-semibold text-slate-900">{item.label}</span>
        {#if item.legalBasis}
          <span class={badgeClass(tone)}>{item.legalBasis}</span>
        {/if}
      </span>
      <span class="mt-1 block text-[13px] leading-relaxed text-slate-600">
        {item.description}
      </span>
    </span>
  </label>
{/snippet}

<div class="mt-5">
  {#if currentStep === 1}
    <section aria-labelledby="step-1-title">
      <div class="flex items-start gap-3">
        <span
          class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700"
        >
          <Building2 class="size-4.5" aria-hidden="true" />
        </span>
        <div>
          <h2 id="step-1-title" class="text-base font-bold text-slate-900">
            Identitas Pengendali Data
          </h2>
          <p class="mt-0.5 text-[13px] leading-relaxed text-slate-600">
            Informasi ini akan tampil pada bagian kepala dokumen Kebijakan
            Privasi Anda.
          </p>
        </div>
      </div>

      <div class="mt-5 grid gap-4 sm:grid-cols-2">
        <div class="sm:col-span-2">
          <label
            for="appName"
            class="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Nama Aplikasi <span class="text-rose-700" aria-hidden="true">*</span>
          </label>
          <input
            id="appName"
            type="text"
            class={inputClass}
            placeholder="Contoh: WarungKu POS"
            autocomplete="organization"
            required
            aria-invalid={appNameError ? 'true' : undefined}
            aria-describedby={appNameError ? 'appName-error' : 'appName-help'}
            bind:value={formState.appName}
          />
          <p id="appName-help" class="mt-1 text-xs text-slate-600">
            Wajib diisi sebelum lanjut ke langkah berikutnya.
          </p>
          {#if appNameError}
            <p
              id="appName-error"
              role="alert"
              class="mt-1 flex items-start gap-1 text-xs font-semibold text-rose-700"
            >
              <AlertCircle class="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              {appNameError}
            </p>
          {/if}
        </div>

        <div>
          <label
            for="appUrl"
            class="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            URL / Paket Aplikasi
          </label>
          <input
            id="appUrl"
            type="text"
            class={inputClass}
            placeholder="https://aplikasi-anda.id"
            autocomplete="url"
            bind:value={formState.appUrl}
          />
        </div>

        <div>
          <label
            for="controllerName"
            class="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Nama Pengendali Data Pribadi
          </label>
          <input
            id="controllerName"
            type="text"
            class={inputClass}
            placeholder="Contoh: CV Digital Nusantara Mandiri"
            autocomplete="organization"
            bind:value={formState.controllerName}
          />
        </div>

        <div>
          <label
            for="contactEmail"
            class="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Email Kontak Privasi
          </label>
          <input
            id="contactEmail"
            type="email"
            class={inputClass}
            placeholder="privasi@aplikasi-anda.id"
            autocomplete="email"
            bind:value={formState.contactEmail}
          />
        </div>

        <div>
          <label
            for="effectiveDate"
            class="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Tanggal Berlaku
          </label>
          <input
            id="effectiveDate"
            type="date"
            class={inputClass}
            bind:value={formState.effectiveDate}
          />
        </div>
      </div>

      <fieldset class="mt-6">
        <legend class="mb-2 text-xs font-semibold text-slate-700">
          Jenis Entitas
        </legend>
        <div class="grid gap-2.5 sm:grid-cols-2">
          {#each ENTITY_TYPE_OPTIONS as option (option.id)}
            {@render optionCard(
              option,
              formState.entityType === option.id,
              'radio',
              'entityType',
              'indigo',
              () => selectEntityType(option.id),
            )}
          {/each}
        </div>
      </fieldset>
    </section>
  {:else if currentStep === 2}
    <section aria-labelledby="step-2-title">
      <div class="flex items-start gap-3">
        <span
          class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700"
        >
          <ShieldAlert class="size-4.5" aria-hidden="true" />
        </span>
        <div>
          <h2 id="step-2-title" class="text-base font-bold text-slate-900">
            Klasifikasi Data Pribadi
          </h2>
          <p class="mt-0.5 text-[13px] leading-relaxed text-slate-600">
            Pilih seluruh kategori data yang benar-benar diproses aplikasi
            Anda sesuai Pasal 4 UU PDP.
          </p>
        </div>
      </div>

      <fieldset class="mt-6">
        <legend class="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-700">
          Data Pribadi Bersifat Umum
          <span
            class="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600"
          >
            {formState.generalData.length} dipilih
          </span>
        </legend>
        <div class="grid gap-2.5 sm:grid-cols-2">
          {#each GENERAL_DATA_OPTIONS as option (option.id)}
            {@render optionCard(
              option,
              formState.generalData.includes(option.id),
              'checkbox',
              'generalData',
              'indigo',
              () =>
                (formState.generalData = toggleValue(
                  formState.generalData,
                  option.id,
                )),
            )}
          {/each}
        </div>
      </fieldset>

      <div
        class="mt-6 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5"
      >
        <p class="flex items-start gap-2 text-xs leading-relaxed text-amber-900">
          <ShieldAlert class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            <strong class="font-semibold">Data Pribadi Spesifik</strong> memerlukan
            perlindungan ekstra sesuai Pasal 4 ayat (2) UU PDP. Pilih hanya
            apabila aplikasi Anda benar-benar memprosesnya.
          </span>
        </p>

        <fieldset class="mt-3">
          <legend class="mb-2 flex items-center gap-2 text-xs font-semibold text-amber-900">
            Data Pribadi Bersifat Spesifik
            <span
              class="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800"
            >
              {formState.specificData.length} dipilih
            </span>
          </legend>
          <div class="grid gap-2.5 sm:grid-cols-2">
            {#each SPECIFIC_DATA_OPTIONS as option (option.id)}
              {@render optionCard(
                option,
                formState.specificData.includes(option.id),
                'checkbox',
                'specificData',
                'amber',
                () =>
                  (formState.specificData = toggleValue(
                    formState.specificData,
                    option.id,
                  )),
              )}
            {/each}
          </div>
        </fieldset>
      </div>
    </section>
  {:else if currentStep === 3}
    <section aria-labelledby="step-3-title">
      <div class="flex items-start gap-3">
        <span
          class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700"
        >
          <Target class="size-4.5" aria-hidden="true" />
        </span>
        <div>
          <h2 id="step-3-title" class="text-base font-bold text-slate-900">
            Tujuan Pemrosesan &amp; Pihak Ketiga
          </h2>
          <p class="mt-0.5 text-[13px] leading-relaxed text-slate-600">
            Tentukan dasar tujuan pemrosesan (Pasal 20 UU PDP) serta mitra
            Prosesor Data Pribadi yang Anda gunakan.
          </p>
        </div>
      </div>

      <fieldset class="mt-6">
        <legend class="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-700">
          Tujuan Pemrosesan
          <span
            class="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600"
          >
            {formState.purposes.length} dipilih
          </span>
        </legend>
        <div class="grid gap-2.5">
          {#each PURPOSE_OPTIONS as option (option.id)}
            {@render optionCard(
              option,
              formState.purposes.includes(option.id),
              'checkbox',
              'purposes',
              'indigo',
              () =>
                (formState.purposes = toggleValue(
                  formState.purposes,
                  option.id,
                )),
            )}
          {/each}
        </div>
      </fieldset>

      <fieldset class="mt-6">
        <legend class="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700">
          Mitra / Pihak Ketiga
          <span
            class="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600"
          >
            {formState.thirdParties.length} dipilih
          </span>
        </legend>
        <p class="mb-2.5 text-[13px] leading-relaxed text-slate-600">
          Seluruh pihak ketiga diperlakukan sebagai Prosesor Data Pribadi yang
          wajib terikat perjanjian kerahasiaan.
        </p>
        <div class="grid gap-2.5 sm:grid-cols-2">
          {#each THIRD_PARTY_OPTIONS as option (option.id)}
            {@render optionCard(
              option,
              formState.thirdParties.includes(option.id),
              'checkbox',
              'thirdParties',
              'indigo',
              () =>
                (formState.thirdParties = toggleValue(
                  formState.thirdParties,
                  option.id,
                )),
            )}
          {/each}
        </div>
      </fieldset>
    </section>
  {:else}
    <section aria-labelledby="step-4-title">
      <div class="flex items-start gap-3">
        <span
          class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700"
        >
          <ShieldAlert class="size-4.5" aria-hidden="true" />
        </span>
        <div>
          <h2 id="step-4-title" class="text-base font-bold text-slate-900">
            Masa Retensi &amp; Keamanan Data
          </h2>
          <p class="mt-0.5 text-[13px] leading-relaxed text-slate-600">
            Tetapkan durasi penyimpanan (Pasal 16 ayat (2) huruf g) dan langkah
            pengamanan (Pasal 35 &amp; 39 UU PDP).
          </p>
        </div>
      </div>

      <fieldset class="mt-6">
        <legend class="mb-2 text-xs font-semibold text-slate-700">
          Masa Retensi Data
        </legend>
        <div class="grid gap-2.5">
          {#each RETENTION_PERIOD_OPTIONS as option (option.id)}
            {@render optionCard(
              option,
              formState.retentionPeriod === option.id,
              'radio',
              'retentionPeriod',
              'indigo',
              () => selectRetentionPeriod(option.id),
            )}
          {/each}
        </div>
      </fieldset>

      <fieldset class="mt-6">
        <legend class="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-700">
          Langkah Pengamanan
          <span
            class="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600"
          >
            {formState.securityMeasures.length} dipilih
          </span>
        </legend>
        <div class="grid gap-2.5 sm:grid-cols-2">
          {#each SECURITY_OPTIONS as option (option.id)}
            {@render optionCard(
              option,
              formState.securityMeasures.includes(option.id),
              'checkbox',
              'securityMeasures',
              'indigo',
              () =>
                (formState.securityMeasures = toggleValue(
                  formState.securityMeasures,
                  option.id,
                )),
            )}
          {/each}
        </div>
      </fieldset>
    </section>
  {/if}

  <div
    class="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4"
  >
    <button
      type="button"
      class="inline-flex h-11 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
      disabled={currentStep === 1}
      onclick={onprev}
    >
      <ChevronLeft class="size-4" aria-hidden="true" />
      Sebelumnya
    </button>

    {#if currentStep < 4}
      <button
        type="button"
        class="inline-flex h-11 items-center gap-1.5 rounded-lg bg-indigo-700 px-4 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-800 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        onclick={onnext}
      >
        Selanjutnya
        <ChevronRight class="size-4" aria-hidden="true" />
      </button>
    {:else}
      <div class="flex items-center gap-3">
        <span
          class="hidden items-center gap-1.5 text-xs font-semibold text-emerald-700 lg:flex"
        >
          <CheckCircle2 class="size-4" aria-hidden="true" />
          Dokumen siap dipratinjau
        </span>
        <button
          type="button"
          class="inline-flex h-11 items-center gap-1.5 rounded-lg bg-indigo-700 px-4 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-800 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 lg:hidden"
          onclick={onpreview}
        >
          <Eye class="size-4" aria-hidden="true" />
          Lihat Pratinjau
        </button>
      </div>
    {/if}
  </div>
</div>
