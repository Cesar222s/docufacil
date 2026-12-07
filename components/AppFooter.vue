<template>
  <footer class="border-t border-slate-200 bg-white">
    <div
      class="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 text-sm text-slate-500 sm:px-8"
    >
      <nav class="flex flex-wrap gap-x-5 gap-y-2" aria-label="Información legal">
        <NuxtLink to="/privacidad" class="hover:text-teal-700">Privacidad</NuxtLink>
        <NuxtLink to="/terminos" class="hover:text-teal-700">Términos</NuxtLink>
        <NuxtLink to="/cookies" class="hover:text-teal-700">Cookies</NuxtLink>
      </nav>
      <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ new Date().getFullYear() }} DocuFácil</p>
        <p>Privacidad primero: tus documentos se procesan en tu dispositivo.</p>
      </div>
    </div>
  </footer>
</template>
