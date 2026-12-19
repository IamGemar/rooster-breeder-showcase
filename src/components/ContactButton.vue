<script setup>
import { computed } from 'vue'
import { business } from '../data/business'

const props = defineProps({
    productName: {
        type: String,
        default: ''
    },
    label: {
        type: String,
        default: 'Contact the owner'
    },
    block: Boolean
})

const href = computed(() => {
    const message = props.productName
        ? `Hello, I'm interested in ${props.productName}. Could you share more details?`
        : 'Hello, I would like to know more about your rooster collection.'

    if (business.messenger) return business.messenger

    if (business.phone) {
        return `https://wa.me/${business.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
    }

    if (business.email) {
        return `mailto:${business.email}?subject=${encodeURIComponent(props.productName ? `Inquiry: ${props.productName}` : 'Rooster collection inquiry')}&body=${encodeURIComponent(message)}`
    }

    return '/contact'
})
</script>

<template>
    <a
        class="btn btn-primary"
        :class="{ 'w-100': block }"
        :href="href"
        :target="href.startsWith('http') ? '_blank' : undefined"
        :rel="href.startsWith('http') ? 'noopener noreferrer' : undefined"
    >
        {{ label }}
        <i class="bi bi-arrow-up-right ms-1" aria-hidden="true"></i>
    </a>
</template>