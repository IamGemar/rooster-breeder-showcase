<script setup>
import { computed } from 'vue'
const props = defineProps({ url: { type: String, default: '' }, title: { type: String, default: 'Rooster video' } })
const embedUrl = computed(() => {
  try { const parsed = new URL(props.url); if (parsed.hostname === 'youtu.be') return `https://www.youtube-nocookie.com/embed/${parsed.pathname.slice(1)}`; if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(parsed.hostname)) { const id = parsed.searchParams.get('v') || parsed.pathname.split('/').filter(Boolean).pop(); return id ? `https://www.youtube-nocookie.com/embed/${id}` : '' } } catch {} return ''
})
</script>
<template><div v-if="embedUrl" class="video-frame"><iframe :src="embedUrl" :title="title" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div></template>
