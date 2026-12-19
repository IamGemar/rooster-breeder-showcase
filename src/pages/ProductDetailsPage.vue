<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { products } from '../data/products'
import { formatPrice } from '../utils/formatPrice'
import ProductGallery from '../components/ProductGallery.vue'
import ProductCard from '../components/ProductCard.vue'
import ContactButton from '../components/ContactButton.vue'
import VideoPlayer from '../components/VideoPlayer.vue'

const route = useRoute()

const product = computed(() =>
    products.find(p => p.slug === route.params.slug)
)

const related = computed(() =>
    products
        .filter(p => p.id !== product.value?.id && p.status === 'Available')
        .slice(0, 3)
)
</script>

<template>
    <section v-if="product" class="container detail-section">
        <div class="breadcrumbs">
            <RouterLink to="/">Home</RouterLink>
            <i class="bi bi-chevron-right" aria-hidden="true"></i>
            <RouterLink to="/roosters">Our roosters</RouterLink>
            <i class="bi bi-chevron-right" aria-hidden="true"></i>
            <span>{{ product.name }}</span>
        </div>

        <div class="detail-grid">
            <ProductGallery :images="product.images" :name="product.name" />

            <div class="detail-info">
                <span class="eyebrow">
                    ROOSTER PROFILE / {{ String(product.id).padStart(3, '0') }}
                </span>

                <div
                    class="detail-status"
                    :class="product.status.toLowerCase() === 'available' ? 'status-available' : 'status-muted'"
                >
                    {{ product.status }}
                </div>

                <h1>{{ product.name }}</h1>
                <p class="detail-breed">{{ product.breed }}</p>
                <div class="detail-price">{{ formatPrice(product.price) }}</div>
                <p class="detail-description">{{ product.description }}</p>

                <div class="spec-list">
                    <div>
                        <span>Age</span>
                        <strong>{{ product.age || 'Not provided' }}</strong>
                    </div>

                    <div>
                        <span>Weight</span>
                        <strong>{{ product.weight || 'Not provided' }}</strong>
                    </div>

                    <div v-for="(value, key) in product.additionalSpecifications" :key="key">
                        <span>{{ key }}</span>
                        <strong>{{ value }}</strong>
                    </div>
                </div>

                <ContactButton
                    :product-name="product.name"
                    label="Inquire about this rooster"
                    block
                />

                <p class="direct-note">
                    You will contact the owner directly. No online checkout or payment is collected on this website.
                </p>
            </div>
        </div>

        <section v-if="product.videoUrl" class="detail-video">
            <span class="eyebrow">VIDEO</span>
            <h2>See this rooster in motion</h2>
            <VideoPlayer
                :url="product.videoUrl"
                :title="`${product.name} demonstration video`"
            />
        </section>

        <section v-if="related.length" class="related-section">
            <div class="section-topline">
                <div>
                    <span class="eyebrow">KEEP EXPLORING</span>
                    <h2>More from the collection</h2>
                </div>

                <RouterLink class="text-link" to="/roosters">
                    View all
                    <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
                </RouterLink>
            </div>

            <div class="product-grid">
                <ProductCard
                    v-for="item in related"
                    :key="item.id"
                    :product="item"
                />
            </div>
        </section>
    </section>

    <section v-else class="container not-found">
        <span class="eyebrow">NOT FOUND</span>
        <h1>This rooster listing isn't here.</h1>
        <p>The listing may have been removed or the link may be incorrect.</p>

        <RouterLink class="btn btn-primary" to="/roosters">
            Return to the catalog
        </RouterLink>
    </section>
</template>