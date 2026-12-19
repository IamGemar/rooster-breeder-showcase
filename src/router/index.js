import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../pages/HomePage.vue'
import CatalogPage from '../pages/CatalogPage.vue'
import ProductDetailsPage from '../pages/ProductDetailsPage.vue'
import AboutPage from '../pages/AboutPage.vue'
import ContactPage from '../pages/ContactPage.vue'
import NotFoundPage from '../pages/NotFoundPage.vue'

const routes = [
    { path: '/', component: HomePage, meta: { title: 'Home' } },
    { path: '/roosters', component: CatalogPage, meta: { title: 'Our Gamefowls' } },
    { path: '/roosters/:slug', component: ProductDetailsPage, meta: { title: 'Gamefowl Details' } },
    { path: '/about', component: AboutPage, meta: { title: 'About the Breeder' } },
    { path: '/contact', component: ContactPage, meta: { title: 'Contact' } },
    { path: '/:pathMatch(.*)*', component: NotFoundPage, meta: { title: 'Page Not Found' } }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior: () => ({ top: 0 })
})

router.afterEach(to => {
    document.title = `${to.meta.title || 'Gamefowl Collection'} | BWV Backyard`
})

export default router