
<script setup>
import { computed } from 'vue'
import { products } from '../data/products'
import { business } from '../data/business'
import ProductCard from '../components/ProductCard.vue'
import SectionHeading from '../components/SectionHeading.vue'
import ContactButton from '../components/ContactButton.vue'

const featured = computed(() =>
  products.filter(p => p.featured && p.status === 'Available').slice(0, 3)
)
</script>

<template>
  <section class="hero-section">
    <div class="container hero-grid">
      <div class="hero-copy">
        <span class="eyebrow">A BREEDER'S COLLECTION</span>
        <h1>
          Good fowls.<br>
          <span>Clear information.</span>
        </h1>
        <p>{{ business.introduction }}</p>

        <div class="hero-actions">
          <RouterLink class="btn btn-primary" to="/roosters">
            Explore our gamefowls
            <i class="bi bi-arrow-up-right ms-1" aria-hidden="true"></i>
          </RouterLink>

          <RouterLink class="btn btn-outline-dark" to="/contact">
            Contact the owner
          </RouterLink>
        </div>

        <div class="hero-note">
          <span class="note-rule"></span>
          <span>Browse the collection. Ask directly. Decide with confidence.</span>
        </div>
      </div>

      <div class="hero-photo">
        <img
          src="/images/rooster-placeholder.svg"
          alt="Rooster in a farm setting"
          fetchpriority="high"
          @error="$event.target.src = '/images/rooster-placeholder.svg'"
        >
        <div class="photo-caption">
          <span>FIELD NOTES / 001</span>
          <span>THE COLLECTION</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section-block container">
    <div class="section-topline">
      <SectionHeading
        eyebrow="SELECTED FOWLS"
        title="Featured from the collection"
        description="A closer look at selected listings. Contact the owner for current details and availability."
      />

      <RouterLink class="text-link section-more" to="/roosters">
        View all gamefowls
        <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
      </RouterLink>
    </div>

    <div v-if="featured.length" class="product-grid">
      <ProductCard
        v-for="product in featured"
        :key="product.id"
        :product="product"
      />
    </div>

    <div v-else class="empty-state">
      There are no featured gamefowls at the moment.
    </div>
  </section>

  <section class="about-strip">
    <div class="container about-grid">
      <div class="about-image">
        <img
          src="/images/rooster-placeholder.svg"
          alt="Farmyard setting"
          loading="lazy"
          @error="$event.target.src = '/images/rooster-placeholder.svg'"
        >
        <span>THE PEOPLE BEHIND THE BIRDS</span>
      </div>

      <div class="about-copy">
        <span class="eyebrow">A PERSONAL APPROACH</span>
        <h2>Built on honest details and direct conversations.</h2>
        <p>{{ business.about }}</p>

        <RouterLink class="text-link" to="/about">
          Meet the breeder
          <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
        </RouterLink>
      </div>
    </div>
  </section>

  <section class="section-block container values-section">
    <SectionHeading
      eyebrow="WHAT TO EXPECT"
      title="A straightforward way to find your next fowl"
      description="The information you need, without the noise."
      centered
    />

    <div class="value-grid">
      <article>
        <span class="value-number">01</span>
        <h3>Clear listings</h3>
        <p>Each gamefowl has its own page for photographs, description, price, and available specifications.</p>
      </article>

      <article>
        <span class="value-number">02</span>
        <h3>Direct communication</h3>
        <p>Questions go straight to the owner, so you can confirm details before making a decision.</p>
      </article>

      <article>
        <span class="value-number">03</span>
        <h3>Information first</h3>
        <p>Listings are designed to make known details easy to find and missing details clear.</p>
      </article>
    </div>
  </section>

  <section class="video-teaser">
    <div class="container video-teaser-inner">
      <div>
        <span class="eyebrow">SEE THEM IN MOTION</span>
        <h2>Photographs tell part of the story.</h2>
        <p>Demonstration videos can be added to individual rooster listings whenever they are available.</p>
      </div>

      <RouterLink to="/roosters" class="btn btn-outline-light">
        Browse the collection
        <i class="bi bi-arrow-up-right ms-1" aria-hidden="true"></i>
      </RouterLink>
    </div>
  </section>

  <section class="contact-band">
    <div class="container contact-band-inner">
      <div>
        <span class="eyebrow">HAVE A QUESTION?</span>
        <h2>Start a conversation.</h2>
        <p>Ask about a specific rooster, availability, or any details you would like to confirm.</p>
      </div>

      <ContactButton label="Contact the owner" />
    </div>
  </section>
</template>
