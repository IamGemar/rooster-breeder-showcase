<script setup>
defineProps({ eyebrow: String, title: String, description: String, centered: Boolean })
</script>
<template><div class="section-heading" :class="{ 'text-center mx-auto': centered }"><span v-if="eyebrow" class="eyebrow">{{ eyebrow }}</span><h2>{{ title }}</h2><p v-if="description">{{ description }}</p></div></template>
