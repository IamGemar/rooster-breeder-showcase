<script setup>
import { business } from '../data/business'
</script>

<template>
    <footer class="site-footer">
        <div class="container footer-main">
            <div class="footer-brand">
                <RouterLink class="brand brand-light" to="/">
                    <span class="brand-mark">
                        <i class="bi bi-feather" aria-hidden="true"></i>
                    </span>
                    <span>
                        <b>BWV</b> Backyard
                    </span>
                </RouterLink>

                <p>{{ business.tagline }}</p>
            </div>

            <div>
                <h2 class="footer-heading">Explore</h2>
                <RouterLink to="/roosters">Our gamefowls</RouterLink>
                <RouterLink to="/about">About the breeder</RouterLink>
                <RouterLink to="/contact">Contact</RouterLink>
            </div>

            <div>
                <h2 class="footer-heading">Get in touch</h2>

                <a
                    v-if="business.phone"
                    :href="`tel:${business.phone}`"
                >
                    {{ business.phone }}
                </a>

                <a
                    v-if="business.email"
                    :href="`mailto:${business.email}`"
                >
                    {{ business.email }}
                </a>

                <a
                    v-if="business.facebook"
                    :href="business.facebook"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Facebook
                </a>

                <span
                    v-if="!business.phone && !business.email && !business.facebook"
                    class="footer-muted"
                >
                    Contact details to be added
                </span>
            </div>
        </div>

        <div class="container footer-bottom">
            <span>
                © {{ new Date().getFullYear() }} {{ business.name }}. All rights reserved.
            </span>
            <span>Direct inquiries. Personal service.</span>
        </div>
    </footer>
</template>