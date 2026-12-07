<script setup lang="ts">
import { Download, FileCheck2, FilePlus2, LoaderCircle, Trash2 } from '@lucide/vue'
import { useSinglePdfTool, type SinglePdfAction } from '~/composables/useSinglePdfTool'

const props = defineProps<{
  action: SinglePdfAction
  buttonLabel: string
}>()

const {
  file,
  pageCount,
  rotation,
  isBusy,
  errorMessage,
  successMessage,
  selectFile,
  handleFileInput,
  processAndDownload,
  clearFile,
} = useSinglePdfTool(props.action)

const fileInput = ref<HTMLInputElement | null>(null)

async function handleDrop(event: DragEvent): Promise<void> {
  if (event.dataTransfer?.files[0]) {
    await selectFile(event.dataTransfer.files[0])
  }
}
</script>

<template>
  <section class="mx-auto max-w-3xl px-5 pb-16 sm:px-8">
    <div
      class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
      @dragover.prevent
      @drop.prevent="handleDrop"
    >
      <button
        v-if="!file"
        type="button"
        class="flex min-h-48 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center transition hover:border-teal-500 hover:bg-teal-50/50 disabled:cursor-wait"
        :disabled="isBusy"
        @click="fileInput?.click()"
      >
        <span class="mb-3 grid size-12 place-items-center rounded-full bg-teal-100 text-teal-800">
          <FilePlus2 :size="23" aria-hidden="true" />
        </span>
        <span class="font-semibold text-slate-900">Arrastra tu archivo PDF aquí</span>
        <span class="mt-1 text-sm text-slate-500">o haz clic para seleccionarlo</span>
      </button>

      <input
        ref="fileInput"
        class="sr-only"
        type="file"
        accept="application/pdf,.pdf"
        :disabled="isBusy"
        aria-label="Seleccionar archivo PDF"
        @change="handleFileInput"
      >

      <div v-if="isBusy" class="mt-2 flex items-center justify-center gap-2 text-sm text-slate-600" role="status">
        <LoaderCircle :size="17" class="animate-spin" aria-hidden="true" />
        Procesando en tu dispositivo…
      </div>

      <div v-if="file" class="mt-1">
        <div class="flex items-center gap-3 rounded-xl border border-slate-200 p-4">
          <FileCheck2 :size="20" class="shrink-0 text-teal-700" aria-hidden="true" />
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-medium text-slate-800">{{ file.name }}</p>
            <p class="mt-1 text-xs text-slate-500">{{ pageCount }} páginas · {{ (file.size / 1024 / 1024).toFixed(2) }} MB</p>
          </div>
          <button type="button" class="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-700" aria-label="Quitar PDF" :disabled="isBusy" @click="clearFile">
            <Trash2 :size="17" aria-hidden="true" />
          </button>
        </div>

        <fieldset v-if="action === 'rotate'" class="mt-5">
          <legend class="mb-2 text-sm font-semibold text-slate-800">Rotación</legend>
          <div class="grid grid-cols-3 gap-2">
            <label v-for="value in ([90, 180, 270] as const)" :key="value" class="cursor-pointer rounded-xl border border-slate-200 p-3 text-center text-sm">
              <input v-model="rotation" class="mr-2" type="radio" name="rotation" :value="value">
              {{ value }}°
            </label>
          </div>
        </fieldset>

        <button
          type="button"
          class="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
          :disabled="isBusy"
          @click="processAndDownload"
        >
          <LoaderCircle v-if="isBusy" :size="17" class="animate-spin" aria-hidden="true" />
          <Download v-else :size="17" aria-hidden="true" />
          {{ isBusy ? 'Procesando…' : buttonLabel }}
        </button>
      </div>

      <p v-if="errorMessage" class="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{{ errorMessage }}</p>
      <p v-if="successMessage" class="mt-5 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">{{ successMessage }}</p>
    </div>
  </section>
</template>
