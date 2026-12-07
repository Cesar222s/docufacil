<script setup lang="ts">
import { ArrowRight, Files } from '@lucide/vue'

defineProps<{
  title: string
  description: string
  to: string
}>()
</script>

<template>
  <NuxtLink
    :to="to"
    class="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
  >
    <span class="mb-5 grid size-11 place-items-center rounded-xl bg-teal-50 text-teal-700">
      <Files :size="21" aria-hidden="true" />
    </span>
    <h3 class="text-lg font-bold text-slate-900">{{ title }}</h3>
    <p class="mt-2 flex-1 text-sm leading-6 text-slate-600">{{ description }}</p>
    <span class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-700">
      Usar herramienta
      <ArrowRight
        :size="16"
        class="transition-transform group-hover:translate-x-1"
        aria-hidden="true"
      />
    </span>
  </NuxtLink>
</template>
