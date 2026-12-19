<script setup>
import { business } from '../data/business'
import { safeExternalUrl } from '../utils/validateUrl'

const facebook = safeExternalUrl(business.facebook)
const instagram = safeExternalUrl(business.instagram)
const messenger = safeExternalUrl(business.messenger)
</script>

<template>
    <section class="page-intro">
        <div class="container">
            <span class="eyebrow">DIRECT CONTACT</span>
            <h1>Let's talk about gamefowls.</h1>
            <p>
                For availability, pricing, or more information, reach out using the contact details below.
            </p>
        </div>
    </section>

    <section class="container contact-page-grid">
        <div class="contact-main">
            <span class="eyebrow">GET IN TOUCH</span>
            <h2>Speak with the owner directly.</h2>
            <p>
                Every inquiry is handled directly by the owner. If you are asking about a particular rooster, include its name or listing number so the conversation can get started more easily.
            </p>

            <div class="contact-methods">
                <a
                    v-if="business.phone"
                    :href="`tel:${business.phone}`"
                    class="contact-method"
                >
                    <span class="contact-icon">
                        <i class="bi bi-telephone" aria-hidden="true"></i>
                    </span>
                    <span>
                        <small>PHONE</small>
                        <strong>{{ business.phone }}</strong>
                    </span>
                    <i class="bi bi-arrow-up-right ms-auto" aria-hidden="true"></i>
                </a>

                <a
                    v-if="business.email"
                    :href="`mailto:${business.email}`"
                    class="contact-method"
                >
                    <span class="contact-icon">
                        <i class="bi bi-envelope" aria-hidden="true"></i>
                    </span>
                    <span>
                        <small>EMAIL</small>
                        <strong>{{ business.email }}</strong>
                    </span>
                    <i class="bi bi-arrow-up-right ms-auto" aria-hidden="true"></i>
                </a>

                <a
                    v-if="messenger"
                    :href="messenger"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="contact-method"
                >
                    <span class="contact-icon">
                        <i class="bi bi-messenger" aria-hidden="true"></i>
                    </span>
                    <span>
                        <small>MESSENGER</small>
                        <strong>Message the owner</strong>
                    </span>
                    <i class="bi bi-arrow-up-right ms-auto" aria-hidden="true"></i>
                </a>

                <a
                    v-if="facebook"
                    :href="facebook"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="contact-method"
                >
                    <span class="contact-icon">
                        <i class="bi bi-facebook" aria-hidden="true"></i>
                    </span>
                    <span>
                        <small>FACEBOOK</small>
                        <strong>Visit our page</strong>
                    </span>
                    <i class="bi bi-arrow-up-right ms-auto" aria-hidden="true"></i>
                </a>

                <a
                    v-if="instagram"
                    :href="instagram"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="contact-method"
                >
                    <span class="contact-icon">
                        <i class="bi bi-instagram" aria-hidden="true"></i>
                    </span>
                    <span>
                        <small>INSTAGRAM</small>
                        <strong>View profile</strong>
                    </span>
                    <i class="bi bi-arrow-up-right ms-auto" aria-hidden="true"></i>
                </a>

                <div
                    v-if="!business.phone && !business.email && !messenger && !facebook && !instagram"
                    class="contact-placeholder"
                >
                    <i class="bi bi-info-circle" aria-hidden="true"></i>
                    <div>
                        <strong>Contact details haven't been added yet.</strong>
                        <p>
                            Update the business information file with a phone number, email, or social media link to activate contact options.
                        </p>
                    </div>
                </div>
            </div>
        </div>

        <aside class="contact-aside">
            <span class="eyebrow">BEFORE YOU REACH OUT</span>
            <h3>Make your inquiry clear.</h3>

            <ol>
                <li>Choose the gamefowls you're interested in.</li>
                <li>Include its listing name or number.</li>
                <li>Ask about current availability and details.</li>
            </ol>

            <p>
                Listings are not reservations. Please confirm all details directly with the owner.
            </p>

            <RouterLink to="/roosters" class="text-link">
                Browse the catalog
                <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
            </RouterLink>
        </aside>
    </section>
</template>