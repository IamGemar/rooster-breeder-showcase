<script setup>
import { computed, ref } from 'vue'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard.vue'

const search = ref('')
const breed = ref('all')
const availability = ref('all')
const sort = ref('newest')

const breeds = computed(() =>
    [...new Set(products.map(p => p.breed))]
)

const filtered = computed(() => {
    const query = search.value.trim().toLowerCase()

    const list = products.filter(p =>
        (!query || `${p.name} ${p.breed} ${p.shortDescription}`.toLowerCase().includes(query)) &&
        (breed.value === 'all' || p.breed === breed.value) &&
        (availability.value === 'all' || p.status.toLowerCase() === availability.value)
    )

    return list.sort((a, b) =>
        sort.value === 'low'
            ? a.price - b.price
            : sort.value === 'high'
                ? b.price - a.price
                : new Date(b.dateAdded) - new Date(a.dateAdded)
    )
})

function resetFilters() {
    search.value = ''
    breed.value = 'all'
    availability.value = 'all'
    sort.value = 'newest'
}
</script>

<template>
    <section class="page-intro">
        <div class="container">
            <span class="eyebrow">THE COLLECTION</span>
            <h1>Our gamefowls</h1>
            <p>
                Explore the listings and open an individual profile for photographs, details, and direct inquiries.
            </p>
        </div>
    </section>

    <section class="container catalog-section">
        <div class="catalog-toolbar">
            <div class="catalog-count">
                <strong>{{ filtered.length }}</strong>
                {{ filtered.length === 1 ? 'listing' : 'listings' }}
                <span>in the collection</span>
            </div>

            <div class="filter-controls">
                <label class="search-control">
                    <i class="bi bi-search" aria-hidden="true"></i>
                    <span class="visually-hidden">Search gamefowls</span>
                    <input
                        v-model="search"
                        type="search"
                        placeholder="Search roosters"
                    />
                </label>

                <label>
                    <span class="visually-hidden">Filter by breed</span>
                    <select v-model="breed">
                        <option value="all">All breeds / types</option>
                        <option
                            v-for="item in breeds"
                            :key="item"
                            :value="item"
                        >
                            {{ item }}
                        </option>
                    </select>
                </label>

                <label>
                    <span class="visually-hidden">Filter by availability</span>
                    <select v-model="availability">
                        <option value="all">All availability</option>
                        <option value="available">Available</option>
                        <option value="reserved">Reserved</option>
                        <option value="sold">Sold</option>
                    </select>
                </label>

                <label>
                    <span class="visually-hidden">Sort listings</span>
                    <select v-model="sort">
                        <option value="newest">Newest first</option>
                        <option value="low">Price: low to high</option>
                        <option value="high">Price: high to low</option>
                    </select>
                </label>
            </div>
        </div>

        <div v-if="filtered.length" class="product-grid catalog-grid">
            <ProductCard
                v-for="product in filtered"
                :key="product.id"
                :product="product"
            />
        </div>

        <div v-else class="empty-state">
            <i class="bi bi-search" aria-hidden="true"></i>
            <h2>No matching gamefowls</h2>
            <p>Try another search term or adjust your filters.</p>
            <button
                class="btn btn-outline-dark"
                type="button"
                @click="resetFilters"
            >
                Clear filters
            </button>
        </div>

        <p class="demo-note">
            <i class="bi bi-info-circle" aria-hidden="true"></i>
            Sample listings are demonstration content. Confirm all details directly with the owner.
        </p>
    </section>
</template>