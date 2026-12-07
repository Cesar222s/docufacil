<script setup lang="ts">
defineProps<{
  title: string
  description: string
  updated: string
  toolName: string
  toolPath: string
}>()
</script>

<template>
  <article class="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
    <nav class="mb-5 flex items-center gap-2 text-sm text-slate-500" aria-label="Migas de pan">
      <NuxtLink to="/" class="hover:text-teal-700">Inicio</NuxtLink>
      <span aria-hidden="true">/</span>
      <NuxtLink to="/guias" class="hover:text-teal-700">Guías</NuxtLink>
    </nav>

    <header class="border-b border-slate-200 pb-8">
      <h1 class="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{{ title }}</h1>
      <p class="mt-4 leading-7 text-slate-600">{{ description }}</p>
      <p class="mt-3 text-sm text-slate-500">Actualizado el {{ updated }}</p>
    </header>

    <div class="guide-content mt-8 space-y-8">
      <slot />
    </div>

    <div class="mt-10 rounded-2xl bg-teal-50 p-5 text-center">
      <p class="font-semibold text-slate-900">¿Quieres hacerlo ahora?</p>
      <NuxtLink
        :to="toolPath"
        class="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800"
      >
        Usar {{ toolName }}
      </NuxtLink>
    </div>
  </article>
</template>
