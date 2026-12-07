<script setup lang="ts">
interface AdsByGoogleWindow {
  adsbygoogle?: Array<Record<string, unknown>>
}

const props = defineProps<{
  ariaLabel?: string
}>()

const runtimeConfig = useRuntimeConfig()
const enabled = computed(
  () =>
    runtimeConfig.public.adsenseEnabled === 'true'
    && /^ca-pub-\d+$/.test(runtimeConfig.public.adsenseClient as string),
)
const client = computed(() => runtimeConfig.public.adsenseClient as string)
const slot = computed(() => runtimeConfig.public.adsenseSlot as string)

useHead({
  script: enabled.value
    ? [
        {
          key: 'adsense-loader',
          src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client.value)}`,
          async: true,
          crossorigin: 'anonymous',
        },
      ]
    : [],
})

onMounted(() => {
  if (!enabled.value || !slot.value) return

  const adsWindow = window as AdsByGoogleWindow & typeof window
  adsWindow.adsbygoogle ||= []
  adsWindow.adsbygoogle.push({})
})
</script>

<template>
  <aside v-if="enabled && slot" class="my-6 text-center" :aria-label="props.ariaLabel || 'Publicidad'">
    <ins
      class="adsbygoogle block"
      style="display:block"
      :data-ad-client="client"
      :data-ad-slot="slot"
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  </aside>
</template>
