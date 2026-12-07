<script setup lang="ts">
import { FileText } from '@lucide/vue'
</script>

<template>
  <header class="border-b border-slate-200 bg-white">
    <nav
      class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      aria-label="Navegación principal"
    >
      <NuxtLink to="/" class="flex items-center gap-2.5 text-slate-900">
        <span class="grid size-9 place-items-center rounded-xl bg-teal-700 text-white">
          <FileText :size="19" aria-hidden="true" />
        </span>
        <span class="text-lg font-bold tracking-tight">DocuFácil</span>
      </NuxtLink>
      <div class="flex items-center gap-4">
        <NuxtLink
          to="/guias"
          class="hidden text-sm font-semibold text-slate-600 transition hover:text-teal-700 sm:block"
        >
          Guías
        </NuxtLink>
        <NuxtLink
          to="/herramientas/unir-pdf"
          class="text-sm font-semibold text-slate-600 transition hover:text-teal-700"
        >
          Herramientas PDF
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>
