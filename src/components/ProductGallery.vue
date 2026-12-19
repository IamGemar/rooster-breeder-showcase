<script setup>
import { ref, watch } from 'vue'
const props = defineProps({ images: { type: Array, default: () => [] }, name: { type: String, default: 'Rooster' } })
const active = ref(0)
watch(() => props.images, () => { active.value = 0 })
</script>
<template>
  <div class="gallery"><div class="gallery-main"><img :src="images[active] || '/images/rooster-placeholder.svg'" :alt="`${name} photograph ${active + 1}`" @error="$event.target.src = '/images/rooster-placeholder.svg'"></div><div v-if="images.length > 1" class="gallery-thumbs" aria-label="Choose a photograph"><button v-for="(image, index) in images" :key="image + index" type="button" :class="{ selected: active === index }" :aria-label="`Show photograph ${index + 1}`" :aria-pressed="active === index" @click="active = index"><img :src="image" :alt="`${name} thumbnail ${index + 1}`" @error="$event.target.src = '/images/rooster-placeholder.svg'"></button></div></div>
</template>
