<script setup lang="ts">
import {
  ArrowDown,
  ArrowUp,
  Download,
  FileCheck2,
  FilePlus2,
  LoaderCircle,
  ShieldCheck,
  Trash2,
} from '@lucide/vue'
import { usePdfMerge } from '~/composables/usePdfMerge'

const {
  files,
  isBusy,
  errorMessage,
  successMessage,
  addFiles,
  removeFile,
  moveFile,
  mergeAndDownload,
  downloadOriginalsZip,
} = usePdfMerge()

const fileInput = ref<HTMLInputElement | null>(null)

async function handleFileChange(event: Event): Promise<void> {
  const input = event.target as HTMLInputElement
  if (input.files) await addFiles(input.files)
  input.value = ''
}

async function handleDrop(event: DragEvent): Promise<void> {
  if (event.dataTransfer?.files) await addFiles(event.dataTransfer.files)
}

const totalPages = computed(() => files.value.reduce((sum, item) => sum + item.pageCount, 0))
</script>

<template>
  <section class="mx-auto max-w-3xl px-5 pb-16 sm:px-8">
    <div
      class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
      @dragover.prevent
      @drop.prevent="handleDrop"
    >
      <button
        type="button"
        class="flex min-h-48 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center transition hover:border-teal-500 hover:bg-teal-50/50 disabled:cursor-wait disabled:opacity-70"
        :disabled="isBusy"
        @click="fileInput?.click()"
      >
        <span class="mb-3 grid size-12 place-items-center rounded-full bg-teal-100 text-teal-800">
          <FilePlus2 :size="23" aria-hidden="true" />
        </span>
        <span class="font-semibold text-slate-900">Arrastra tus archivos PDF aquí</span>
        <span class="mt-1 text-sm text-slate-500">o haz clic para seleccionarlos</span>
        <span class="mt-3 text-xs text-slate-400">Tus archivos nunca salen de este dispositivo</span>
      </button>
      <input
        ref="fileInput"
        class="sr-only"
        type="file"
        accept="application/pdf,.pdf"
        multiple
        :disabled="isBusy"
        aria-label="Seleccionar archivos PDF"
        @change="handleFileChange"
      >

      <div
        v-if="isBusy && files.length === 0"
        class="mt-6 flex items-center justify-center gap-2 text-sm text-slate-600"
        role="status"
      >
        <LoaderCircle :size="17" class="animate-spin" aria-hidden="true" />
        Procesando archivos en tu dispositivo…
      </div>

      <div v-if="files.length" class="mt-7">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 class="font-semibold text-slate-900">Documentos seleccionados</h2>
          <span class="text-sm text-slate-500">
            {{ files.length }} archivos · {{ totalPages }} páginas
          </span>
        </div>

        <ol class="divide-y divide-slate-100 rounded-xl border border-slate-200">
          <li
            v-for="(item, index) in files"
            :key="item.id"
            class="flex items-center gap-3 p-3 sm:p-4"
          >
            <FileCheck2 :size="19" class="shrink-0 text-teal-700" aria-hidden="true" />
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-medium text-slate-800">{{ item.file.name }}</p>
              <p class="mt-0.5 text-xs text-slate-500">
                {{ item.pageCount }} {{ item.pageCount === 1 ? 'página' : 'páginas' }}
                · {{ (item.file.size / 1024 / 1024).toFixed(2) }} MB
              </p>
            </div>
            <div class="flex items-center gap-1">
              <button
                type="button"
                class="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                :aria-label="`Mover ${item.file.name} hacia arriba`"
                :disabled="index === 0 || isBusy"
                @click="moveFile(index, -1)"
              >
                <ArrowUp :size="17" aria-hidden="true" />
              </button>
              <button
                type="button"
                class="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                :aria-label="`Mover ${item.file.name} hacia abajo`"
                :disabled="index === files.length - 1 || isBusy"
                @click="moveFile(index, 1)"
              >
                <ArrowDown :size="17" aria-hidden="true" />
              </button>
              <button
                type="button"
                class="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-700 disabled:opacity-30"
                :aria-label="`Quitar ${item.file.name}`"
                :disabled="isBusy"
                @click="removeFile(item.id)"
              >
                <Trash2 :size="17" aria-hidden="true" />
              </button>
            </div>
          </li>
        </ol>

        <div class="mt-5 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            class="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
            :disabled="files.length < 2 || isBusy"
            @click="mergeAndDownload"
          >
            <LoaderCircle v-if="isBusy" :size="17" class="animate-spin" aria-hidden="true" />
            <Download v-else :size="17" aria-hidden="true" />
            {{ isBusy ? 'Procesando…' : 'Unir y descargar PDF' }}
          </button>
          <button
            type="button"
            class="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            :disabled="isBusy"
            @click="downloadOriginalsZip"
          >
            <Download :size="17" aria-hidden="true" />
            Descargar originales (.zip)
          </button>
        </div>
        <p v-if="files.length < 2" class="mt-2 text-center text-xs text-slate-500">
          Agrega al menos dos archivos para unirlos.
        </p>
      </div>

      <p
        v-if="errorMessage"
        class="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800"
        role="alert"
      >
        {{ errorMessage }}
      </p>
      <p
        v-if="successMessage"
        class="mt-5 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        role="status"
      >
        {{ successMessage }}
      </p>
    </div>

    <div class="mt-5 flex items-start gap-3 rounded-2xl bg-teal-50 p-4 text-sm text-teal-950">
      <ShieldCheck :size="20" class="mt-0.5 shrink-0 text-teal-700" aria-hidden="true" />
      <p>
        <strong>Privado por diseño.</strong> La lectura y unión de documentos ocurre en tu
        navegador. DocuFácil no sube ni almacena tus archivos.
      </p>
    </div>
  </section>
</template>
