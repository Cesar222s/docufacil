<script setup lang="ts">
interface AdsByGoogleWindow {
  adsbygoogle?: Array<Record<string, unknown>>
}

const props = defineProps<{
  ariaLabel?: string
}>()

const runtimeConfig = useRuntimeConfig()
const adsenseEnabled: unknown = runtimeConfig.public.adsenseEnabled
const client = computed(() => String(runtimeConfig.public.adsenseClient ?? ''))
const slot = computed(() => String(runtimeConfig.public.adsenseSlot ?? ''))
const enabled = computed(
  () =>
    (adsenseEnabled === true || adsenseEnabled === 'true')
    && /^ca-pub-\d+$/.test(client.value),
)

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
