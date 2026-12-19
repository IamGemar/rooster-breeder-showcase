<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const menuOpen = ref(false)
const route = useRoute()

watch(() => route.fullPath, () => {
    menuOpen.value = false
})
</script>

<template>
    <header class="site-header">
        <nav
            class="navbar navbar-expand-lg container site-nav"
            aria-label="Main navigation"
        >
            <RouterLink
                class="brand"
                to="/"
                aria-label="Field and Feather home"
            >
                <span class="brand-mark">
                    <i class="bi bi-feather" aria-hidden="true"></i>
                </span>
                <span>
                    <b>BWV </b> Backyard
                </span>
            </RouterLink>

            <button
                class="navbar-toggler"
                type="button"
                :aria-expanded="menuOpen"
                aria-controls="mainNav"
                aria-label="Toggle navigation"
                @click="menuOpen = !menuOpen"
            >
                <span class="navbar-toggler-icon"></span>
            </button>

            <div
                id="mainNav"
                class="collapse navbar-collapse"
                :class="{ show: menuOpen }"
            >
                <ul class="navbar-nav ms-auto align-items-lg-center">
                    <li class="nav-item">
                        <RouterLink
                            class="nav-link"
                            to="/"
                            exact-active-class="active"
                        >
                            Home
                        </RouterLink>
                    </li>

                    <li class="nav-item">
                        <RouterLink
                            class="nav-link"
                            to="/roosters"
                            active-class="active"
                        >
                            Our Gamefowls
                        </RouterLink>
                    </li>

                    <li class="nav-item">
                        <RouterLink
                            class="nav-link"
                            to="/about"
                            active-class="active"
                        >
                            About
                        </RouterLink>
                    </li>

                    <li class="nav-item">
                        <RouterLink
                            class="nav-link"
                            to="/contact"
                            active-class="active"
                        >
                            Contact
                        </RouterLink>
                    </li>

                    <li class="nav-item ms-lg-3">
                        <a
                            class="btn btn-primary"
                            href="https://www.facebook.com/profile.php?id=61574539663730"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Get in touch
                            <i class="bi bi-arrow-up-right ms-1" aria-hidden="true"></i>
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    </header>
</template>