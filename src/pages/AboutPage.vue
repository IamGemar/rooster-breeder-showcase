<script setup>
import { business } from '../data/business'
</script>

<template>
    <section class="page-intro">
        <div class="container">
            <span class="eyebrow">OUR STORY</span>
            <h1>About the breeder</h1>
            <p>A little about the person and approach behind the collection.</p>
        </div>
    </section>

    <section class="container owner-section">
        <div class="owner-photo">
            <img
                src="/images/rooster-placeholder.svg"
                alt="Open farmland"
                loading="lazy"
                @error="$event.target.src = '/images/rooster-placeholder.svg'"
            >
            <span>THE BREEDER / THE PLACE</span>
        </div>

        <div class="owner-copy">
            <span class="eyebrow">A PERSONAL INTRODUCTION</span>
            <h2>{{ business.ownerName }}</h2>
            <p class="owner-lead">{{ business.introduction }}</p>
            <p>{{ business.about }}</p>

            <div class="owner-facts">
                <div v-if="business.location">
                    <span>Location</span>
                    <strong>{{ business.location }}</strong>
                </div>

                <div v-if="business.hours">
                    <span>Hours</span>
                    <strong>{{ business.hours }}</strong>
                </div>

                <div>
                    <span>Approach</span>
                    <strong>Direct owner communication</strong>
                </div>
            </div>

            <a
                class="btn btn-primary"
                href="https://www.facebook.com/profile.php?id=61574539663730"
                target="_blank"
                rel="noopener noreferrer"
            >
                Get in touch
                <i class="bi bi-arrow-up-right ms-1" aria-hidden="true"></i>
            </a>
        </div>
    </section>
</template>