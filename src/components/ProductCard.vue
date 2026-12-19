<script setup>
import { computed } from 'vue'
import { formatPrice } from '../utils/formatPrice'
const props = defineProps({ product: { type: Object, required: true } })
const statusClass = computed(() => props.product.status.toLowerCase() === 'available' ? 'status-available' : 'status-muted')
</script>
<template>
  <article class="product-card">
    <RouterLink class="product-image-wrap" :to="`/roosters/${product.slug}`" :aria-label="`View ${product.name} details`"><img :src="product.images[0]" :alt="`${product.name} — ${product.breed}`" loading="lazy" @error="$event.target.src = '/images/rooster-placeholder.svg'"><span class="image-index">{{ String(product.id).padStart(2, '0') }}</span></RouterLink>
    <div class="product-card-body"><div class="product-meta"><span>{{ product.breed }}</span><span class="status" :class="statusClass">{{ product.status }}</span></div><h3><RouterLink :to="`/roosters/${product.slug}`">{{ product.name }}</RouterLink></h3><p>{{ product.shortDescription }}</p><div class="product-card-bottom"><strong>{{ formatPrice(product.price) }}</strong><RouterLink class="text-link" :to="`/roosters/${product.slug}`">View details <i class="bi bi-arrow-up-right" aria-hidden="true"></i></RouterLink></div></div>
  </article>
</template>
