<script setup lang="ts">
defineProps<{
  title: string
  description: string
  updated?: string
}>()
</script>

<template>
  <article class="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
    <header class="border-b border-slate-200 pb-8">
      <h1 class="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{{ title }}</h1>
      <p class="mt-4 max-w-2xl leading-7 text-slate-600">{{ description }}</p>
      <p v-if="updated" class="mt-3 text-sm text-slate-500">Última actualización: {{ updated }}</p>
    </header>
    <div class="legal-content mt-8 space-y-8">
      <slot />
    </div>
  </article>
</template>
