<template>
  <div class="home-page">

    <!-- ========================================================= -->
    <!--  HERO CAROUSEL – 3 images auto-slide                      -->
    <!-- ========================================================= -->
    <section class="relative h-[70vh] md:h-[80vh] lg:h-[90vh] overflow-hidden">
      <!-- Carousel images -->
      <div
        v-for="(slide, index) in slides"
        :key="index"
        class="absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out"
        :class="[
          currentSlide === index ? 'opacity-100 scale-100' : 'opacity-0 scale-105',
        ]"
      >
        <img
          :src="slide.image"
          :alt="slide.title"
          class="w-full h-full object-cover"
        />
        <!-- Dark overlay with gradient -->
        <div class="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/40 to-transparent"></div>

        <!-- Overlay content -->
        <div class="absolute inset-0 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div class="text-center text-white max-w-4xl mx-auto">
            <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/30 backdrop-blur-sm border border-white/20 text-sm font-medium tracking-wider uppercase mb-4 animate-fade-in-down">
              <i :class="slide.badgeIcon" class="text-base"></i>
              {{ slide.badge }}
            </div>
            <h1 class="text-3xl sm:text-5xl lg:text-7xl font-bold leading-tight animate-fade-in-down animation-delay-200">
              {{ slide.title }}
            </h1>
            <p class="mt-4 text-base sm:text-xl lg:text-2xl text-white/80 animate-fade-in-down animation-delay-400">
              {{ slide.description }}
            </p>
            <div class="mt-8 flex flex-wrap justify-center gap-4 animate-fade-in-down animation-delay-600">
              <router-link
                to="/services"
                class="px-6 py-3 rounded-full bg-secondary hover:bg-secondary/80 text-white font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                Discover our services
              </router-link>
              <router-link
                to="/contact"
                class="px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-medium transition-all duration-300 border border-white/20 hover:border-white/40 hover:scale-105"
              >
                Contact us
              </router-link>
            </div>
          </div>
        </div>
      </div>

      <!-- Progress indicators (dots) -->
      <div class="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        <button
          v-for="(_, index) in slides"
          :key="index"
          @click="goToSlide(index)"
          class="w-3 h-3 rounded-full transition-all duration-300"
          :class="[
            currentSlide === index
              ? 'w-10 bg-secondary'
              : 'bg-white/40 hover:bg-white/60'
          ]"
          :aria-label="`Go to slide ${index + 1}`"
        ></button>
      </div>

      <!-- Navigation arrows -->
      <button
        @click="prevSlide"
        class="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white text-2xl transition-all duration-300 hover:scale-110 border border-white/20 hidden md:flex items-center justify-center"
        aria-label="Previous slide"
      >
        <i class="bx bx-chevron-left"></i>
      </button>
      <button
        @click="nextSlide"
        class="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white text-2xl transition-all duration-300 hover:scale-110 border border-white/20 hidden md:flex items-center justify-center"
        aria-label="Next slide"
      >
        <i class="bx bx-chevron-right"></i>
      </button>
    </section>

    <!-- ========================================================= -->
    <!--  TAGLINE BANNER – "Over 10 years of experience"          -->
    <!-- ========================================================= -->
    <section class="bg-primary text-white py-12 px-4 border-t border-white/5">
      <div class="container mx-auto max-w-6xl">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div class="animate-fade-in-up">
            <div class="text-4xl font-bold text-secondary flex items-center justify-center gap-2">
              <i class="bx bx-time-five text-4xl"></i> 10+
            </div>
            <div class="text-sm uppercase tracking-wider text-white/60 mt-1">Years of experience</div>
          </div>
          <div class="animate-fade-in-up animation-delay-200">
            <div class="text-4xl font-bold text-secondary flex items-center justify-center gap-2">
              <i class="bx bx-smile text-4xl"></i> 100%
            </div>
            <div class="text-sm uppercase tracking-wider text-white/60 mt-1">Client satisfaction</div>
          </div>
          <div class="animate-fade-in-up animation-delay-400">
            <div class="text-4xl font-bold text-secondary flex items-center justify-center gap-2">
              <i class="bx bx-category text-4xl"></i> 4
            </div>
            <div class="text-sm uppercase tracking-wider text-white/60 mt-1">Areas of expertise</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  INTRODUCTION – Alibfa in a few words                    -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-5xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-tertiary/20 text-secondary text-sm font-medium tracking-wider uppercase mb-4">
            Our philosophy
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            Solutions, <span class="text-secondary">not just personnel</span>
          </h2>
          <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Alibfa Solutions LLC provides targeted audit remediation and compliance enhancement services.
          </p>
        </div>

        <div class="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p class="text-gray-700 leading-relaxed">
              We support <strong class="text-primary">government agencies</strong>,
              <strong class="text-primary">non‑profit organizations</strong> and
              <strong class="text-primary">financial institutions</strong> facing:
            </p>
            <ul class="mt-4 space-y-2 text-gray-700">
              <li class="flex items-start gap-3">
                <i class="bx bx-error-circle text-secondary text-xl mt-0.5"></i>
                <span>regulatory compliance issues</span>
              </li>
              <li class="flex items-start gap-3">
                <i class="bx bx-error-circle text-secondary text-xl mt-0.5"></i>
                <span>recordkeeping deficiencies</span>
              </li>
              <li class="flex items-start gap-3">
                <i class="bx bx-error-circle text-secondary text-xl mt-0.5"></i>
                <span>financial reporting gaps</span>
              </li>
            </ul>
            <p class="mt-6 text-gray-700 leading-relaxed bg-tertiary/10 p-6 rounded-2xl border border-tertiary/20">
              <i class="bx bx-check-circle text-secondary mr-2"></i>
              <strong>Alibfa Solutions</strong> delivers clearly defined, results‑oriented remediation engagements to restore compliance and reduce organisational and financial risks within agreed timeframes.
            </p>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-linear-to-br from-primary/5 to-tertiary/10 p-6 rounded-2xl text-center border border-primary/5 group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <i class="bx bx-building text-5xl text-primary/70 group-hover:text-secondary transition-colors duration-300"></i>
              <div class="text-sm font-semibold text-primary mt-2">Government</div>
            </div>
            <div class="bg-linear-to-br from-primary/5 to-tertiary/10 p-6 rounded-2xl text-center border border-primary/5 group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <i class="bx bx-heart text-5xl text-primary/70 group-hover:text-secondary transition-colors duration-300"></i>
              <div class="text-sm font-semibold text-primary mt-2">NGOs / Associations</div>
            </div>
            <div class="bg-linear-to-br from-primary/5 to-tertiary/10 p-6 rounded-2xl text-center border border-primary/5 group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <i class="bx bx-coin-stack text-5xl text-primary/70 group-hover:text-secondary transition-colors duration-300"></i>
              <div class="text-sm font-semibold text-primary mt-2">Financial services</div>
            </div>
            <div class="bg-linear-to-br from-primary/5 to-tertiary/10 p-6 rounded-2xl text-center border border-primary/5 group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <i class="bx bx-globe text-5xl text-primary/70 group-hover:text-secondary transition-colors duration-300"></i>
              <div class="text-sm font-semibold text-primary mt-2">Remote / On‑site</div>
            </div>
          </div>
        </div>
      </div>
    </section>

<!-- ========================================================= -->
<!--  SERVICES – enhanced version with your colours           -->
<!-- ========================================================= -->
<section class="py-24 px-6 md:px-12 relative overflow-hidden" style="background: linear-gradient(135deg, var(--color-senary) 0%, var(--color-quinary) 100%);">
  <!-- Decorative effects -->
  <div class="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5" style="background-color: var(--color-primary);"></div>
  <div class="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-5" style="background-color: var(--color-primary);"></div>

  <div class="max-w-7xl mx-auto text-center relative z-10">
    <div class="mb-12">
      <span class="inline-block px-4 py-1 rounded-full text-xs font-semibold tracking-wider mb-4" style="background-color: rgba(41, 45, 108, 0.1); color: var(--color-primary);">
        OUR SERVICES
      </span>
      <h2 class="text-4xl md:text-5xl font-extrabold mb-4" style="color: var(--color-primary);">
        Key service areas
      </h2>
      <div class="w-20 h-1 mx-auto rounded-full" style="background-color: var(--color-primary);"></div>
      <p class="text-gray-600 mt-6 max-w-2xl mx-auto">
        Tailored engagements to restore compliance and reduce risks
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <!-- Service card -->
      <div v-for="(card, index) in serviceCards" :key="index" class="group cursor-pointer" @click="openServiceCard(card)">
        <div class="relative h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-3">
          <!-- Image -->
          <img :src="card.img" class="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-110" />
          <!-- Overlay with gradient -->
          <div class="absolute inset-0" style="background: linear-gradient(to top, var(--color-primary) 0%, transparent 50%);"></div>
          <!-- Content -->
          <div class="absolute bottom-0 left-0 right-0 p-6 text-left z-10">
            <div class="text-4xl font-bold text-white/30 mb-2">{{ String(index + 1).padStart(2, '0') }}</div>
            <h3 class="text-2xl font-bold text-white mb-2 drop-shadow-lg">{{ card.title }}</h3>
            <div class="w-12 h-0.5 rounded-full mb-3" style="background-color: var(--color-secondary);"></div>
            <p class="text-white/80 text-sm">{{ card.shortDescription }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Service Modal -->
  <transition name="fade">
    <div v-if="selectedService" class="fixed inset-0 bg-black/10 bg-opacity-60 flex items-center justify-center z-50 p-4" @click.self="selectedService = null">
      <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden relative animate-scaleIn">
        <div class="relative h-48 overflow-hidden">
          <img :src="selectedService.img" class="w-full h-full object-cover" />
          <div class="absolute inset-0" style="background: linear-gradient(135deg, var(--color-primary) 0%, transparent 100%);"></div>
          <button @click="selectedService = null" class="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/30 transition text-xl">
            ✕
          </button>
        </div>
        <div class="p-8">
          <h3 class="text-3xl font-bold mb-4" style="color: var(--color-primary);">{{ selectedService.title }}</h3>
          <p class="text-gray-600 mb-6">{{ selectedService.fullDescription }}</p>
          <ul class="space-y-3">
            <li v-for="(detail, i) in selectedService.details" :key="i" class="flex items-start gap-3">
              <svg class="w-5 h-5 mt-0.5 flex-shrink-0" style="color: var(--color-secondary);" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              <span class="text-gray-700">{{ detail }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </transition>
</section>

    <!-- ========================================================= -->
    <!--  WHY ALIBFA                                              -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-6xl">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span class="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium tracking-wider uppercase mb-4">
              Why Alibfa Solutions ?
            </span>
            <h2 class="text-3xl md:text-5xl font-bold text-primary mb-6">
              Results above all
            </h2>
            <ul class="space-y-4">
              <li
                v-for="(item, index) in pourquoi"
                :key="index"
                class="flex items-start gap-3 group cursor-default"
              >
                <span class="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-secondary/40 transition-colors duration-300">
                  <i class="bx bx-check text-secondary text-sm"></i>
                </span>
                <span class="text-gray-700 group-hover:text-primary transition-colors duration-300">
                  {{ item }}
                </span>
              </li>
            </ul>
          </div>
          <div class="bg-linear-to-br from-primary/5 to-tertiary/10 p-8 rounded-3xl border border-primary/10">
            <h3 class="text-2xl font-bold text-primary mb-4">How Alibfa works</h3>
            <p class="text-gray-600 text-sm mb-4">Supported contract types :</p>
            <ul class="space-y-2 text-sm text-gray-700">
              <li class="flex items-center gap-2">
                <i class="bx bx-check-circle text-secondary"></i>
                Contracts below the micro‑purchase threshold
              </li>
              <li class="flex items-center gap-2">
                <i class="bx bx-check-circle text-secondary"></i>
                Contracts under simplified acquisition procedures
              </li>
              <li class="flex items-center gap-2">
                <i class="bx bx-check-circle text-secondary"></i>
                Sole‑source or limited‑competition contracts
              </li>
              <li class="flex items-center gap-2">
                <i class="bx bx-check-circle text-secondary"></i>
                Task orders and Blanket Purchase Agreements (BPA)
              </li>
            </ul>
            <div class="mt-6 p-4 bg-primary/5 rounded-xl border border-primary/10">
              <p class="text-sm text-gray-600 font-medium">Every engagement starts with :</p>
              <ul class="mt-2 flex flex-wrap gap-2">
                <span class="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary">
                  <i class="bx bx-target-lock mr-1"></i> Defined scope
                </span>
                <span class="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary">
                  <i class="bx bx-list-check mr-1"></i> Agreed deliverables
                </span>
                <span class="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary">
                  <i class="bx bx-calendar mr-1"></i> Clear timeline
                </span>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  OPERATIONAL STRENGTHS + NAICS                           -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-primary/5">
      <div class="container mx-auto max-w-6xl">
        <div class="grid md:grid-cols-2 gap-12">
          <div>
            <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
              Strengths
            </span>
            <h3 class="text-2xl font-bold text-primary mb-4">
              Operational
            </h3>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <li
                v-for="(point, index) in pointsForts"
                :key="index"
                class="flex items-center gap-2 bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
              >
                <i class="bx bx-check-circle text-secondary text-lg"></i>
                <span class="text-sm text-gray-700">{{ point }}</span>
              </li>
            </ul>
          </div>
          <div>
            <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
              NAICS Codes
            </span>
            <h3 class="text-2xl font-bold text-primary mb-4">
              Classification
            </h3>
            <div class="space-y-3">
              <div
                v-for="(code, index) in naicsCodes"
                :key="index"
                class="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 border-l-4"
                :style="{ borderLeftColor: code.color }"
              >
                <div class="font-mono text-sm font-bold text-primary">{{ code.code }}</div>
                <div class="text-sm text-gray-600">{{ code.label }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  CONTACT – Card with Fanta Cisse                         -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-primary text-white">
      <div class="container mx-auto max-w-4xl text-center">
        <span class="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-medium tracking-wider uppercase mb-4">
          Contact us
        </span>
        <h2 class="text-3xl md:text-5xl font-bold mb-6">
          Let's talk about your project
        </h2>
        <p class="text-lg text-white/70 max-w-2xl mx-auto mb-8">
          We're here to listen and address your specific needs.
        </p>

        <div class="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20 max-w-2xl mx-auto">
          <div class="flex flex-col md:flex-row items-center gap-6">
            <div class="w-24 h-24 rounded-full bg-secondary/30 flex items-center justify-center border-4 border-secondary/50 shrink-0">
              <span class="text-4xl font-bold">FC</span>
            </div>
            <div class="text-left">
              <h3 class="text-xl font-semibold">Fanta Cisse</h3>
              <p class="text-sm text-white/60">Managing Consultant</p>
              <div class="mt-3 space-y-2 text-sm">
                <div class="flex items-center gap-3">
                  <i class="bx bx-map text-secondary text-lg"></i>
                  <span class="text-white/70">Burtonsville, Maryland, USA</span>
                </div>
                <div class="flex items-center gap-3">
                  <i class="bx bx-envelope text-secondary text-lg"></i>
                  <a href="mailto:fanta@alibfasolutions.com" class="text-white/70 hover:text-white transition-colors">
                    fanta@alibfasolutions.com
                  </a>
                </div>
                <div class="flex items-center gap-3">
                  <i class="bx bx-phone text-secondary text-lg"></i>
                  <a href="tel:2404770564" class="text-white/70 hover:text-white transition-colors">
                    240-477-0564
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div class="mt-6 flex flex-wrap justify-center gap-3 text-xs">
            <span class="px-4 py-2 rounded-full bg-white/10 border border-white/10">
              <i class="bx bx-barcode mr-1"></i> UEI : E36TBCQKQ4J6
            </span>
            <span class="px-4 py-2 rounded-full bg-white/10 border border-white/10">
              <i class="bx bx-barcode mr-1"></i> CAGE : 18YF4
            </span>
            <span class="px-4 py-2 rounded-full bg-secondary/20 border border-secondary/30">
              <i class="bx bx-check-circle mr-1"></i> Minority &amp; Woman‑owned
            </span>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

// ==============================================================
// 1. CAROUSEL IMAGES – adapt with your own images
// ==============================================================
import hero1 from '@/assets/images/header1.jpg'
import hero2 from '@/assets/images/header2.jpg'
import hero3 from '@/assets/images/header3.jpg'

// ==============================================================
// 2. DATA
// ==============================================================

// Carousel slides
interface Slide {
  image: string
  title: string
  description: string
  badge: string
  badgeIcon: string
}

const slides = ref<Slide[]>([
  {
    image: hero1,
    title: 'Audit & Compliance',
    description: 'Tailored solutions for your regulatory needs',
    badge: 'Expertise',
    badgeIcon: 'bx bx-search-alt'
  },
  {
    image: hero2,
    title: 'Strategic Advisory',
    description: 'Reduce risks and improve performance',
    badge: 'Performance',
    badgeIcon: 'bx bx-bar-chart-alt-2'
  },
  {
    image: hero3,
    title: 'Audit Readiness',
    description: 'Face every audit with confidence and peace of mind',
    badge: 'Assurance',
    badgeIcon: 'bx bx-check-circle'
  }
])

// ==============================================================
// SERVICES – DATA FOR KM360‑STYLE CARDS
// ==============================================================
// Import images (adapt to your own files)
// If you don't have images yet, you can use placeholders or solid colours.
// I'm keeping the imports as they are; replace with your own images.
import service1 from '@/assets/images/apropos.jpg'
import service2 from '@/assets/images/contrat.jpg'
import service3 from '@/assets/images/decouverte.jpg'
import service4 from '@/assets/images/illustration.jpg'

interface ServiceCard {
  img: string
  title: string
  shortDescription: string
  fullDescription: string
  details: string[]
}

const serviceCards = ref<ServiceCard[]>([
  {
    img: service1,
    title: 'Internal audit & financial review',
    shortDescription: 'Full planning, transaction testing, weakness identification, and actionable reports.',
    fullDescription: 'We conduct comprehensive internal audits, examining your financial and operational processes. We identify gaps, propose corrections, and help you implement robust controls.',
    details: [
      'Detailed audit engagement planning',
      'Transaction testing and control evaluation',
      'Clear reports with concrete recommendations',
      'Support in implementing corrective actions'
    ]
  },
  {
    img: service2,
    title: 'Compliance monitoring',
    shortDescription: 'Mapping of requirements, control assessment, and record verification.',
    fullDescription: 'We help you navigate the maze of regulatory requirements. We map obligations, assess the effectiveness of your internal controls, and strengthen your compliance framework.',
    details: [
      'Identification of applicable standards',
      'Evaluation of existing controls',
      'Proposal of corrective measures',
      'Ongoing regulatory watch'
    ]
  },
  {
    img: service3,
    title: 'Audit preparation',
    shortDescription: 'Readiness assessment, organisation of supporting documents, and training.',
    fullDescription: 'We prepare you to face external audits with confidence. We assess your readiness, organise your supporting files, and train your teams in best practices.',
    details: [
      'Preparation audit (gap analysis)',
      'Organisation and digitisation of supporting documents',
      'Team training on audit procedures',
      'Mock audit to test your resilience'
    ]
  },
  {
    img: service4,
    title: 'Risk management & advisory',
    shortDescription: 'Risk identification, remediation plans, and drafting of internal policies.',
    fullDescription: 'We turn risk management into a true performance driver. We identify key risks, develop action plans, and draft internal policies tailored to your organisation.',
    details: [
      'Mapping of operational and financial risks',
      'Development of remediation plans',
      'Drafting of policies and procedures',
      'Support in implementation'
    ]
  }
])

// ==============================================================
// MODAL LOGIC
// ==============================================================
const selectedService = ref<ServiceCard | null>(null)

const openServiceCard = (card: ServiceCard) => {
  selectedService.value = card
}

// ==============================================================
// OTHER DATA (unchanged structure)
// ==============================================================

// Why Alibfa
const pourquoi = ref([
  'Results first, not hourly billing.',
  'High‑level expertise on every project.',
  'Clear deliverables suited to decision‑makers.',
  'Practical support from start to finish.',
  'Solid knowledge of the public sector and non‑profit organisations.',
  'Over 10 years of recognised experience in the audit field.'
])

// Operational strengths
const pointsForts = ref([
  'Independent and objective assessments.',
  'Results‑based approach.',
  'Technology‑assisted document analysis.',
  'Clear reports adapted to the audience.',
  'Fast, efficient and responsive project execution.'
])

// NAICS codes
const naicsCodes = ref([
  { code: '541611', label: 'Administrative Management and General Management Consulting Services', color: '#47B06E' },
  { code: '541618', label: 'Other Management Consulting Services', color: '#292D6C' },
  { code: '561990', label: 'All Other Support Services', color: '#7B7FA1' },
  { code: '518210', label: 'Data Processing Services', color: '#ABD9BC' }
])

// ==============================================================
// 3. CAROUSEL LOGIC
// ==============================================================

const currentSlide = ref<number>(0)
let intervalId: ReturnType<typeof setInterval> | null = null

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.value.length
}

const prevSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + slides.value.length) % slides.value.length
}

const goToSlide = (index: number) => {
  currentSlide.value = index
  resetAutoPlay()
}

const startAutoPlay = () => {
  if (intervalId) clearInterval(intervalId)
  intervalId = setInterval(nextSlide, 5000)
}

const resetAutoPlay = () => {
  if (intervalId) {
    clearInterval(intervalId)
    startAutoPlay()
  }
}

onMounted(() => {
  startAutoPlay()
})

onBeforeUnmount(() => {
  if (intervalId) clearInterval(intervalId)
})
</script>

<style scoped>
/* ============================================================
   CUSTOM ANIMATIONS
   ============================================================ */

/* Fade in down */
@keyframes fade-in-down {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-down {
  animation: fade-in-down 0.8s ease-out forwards;
  opacity: 0;
}

.animate-fade-in-up {
  animation: fade-in-down 0.8s ease-out forwards;
  opacity: 0;
}

/* Delays */
.animation-delay-200 {
  animation-delay: 0.2s;
}
.animation-delay-400 {
  animation-delay: 0.4s;
}
.animation-delay-600 {
  animation-delay: 0.6s;
}

/* ============================================================
   CAROUSEL TRANSITION
   ============================================================ */
.carousel-transition {
  transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
}

/* ============================================================
   MODAL TRANSITIONS
   ============================================================ */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.animate-scaleIn {
  animation: scaleIn 0.3s ease forwards;
}
@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* ============================================================
   SMALL RESPONSIVE TWEAKS
   ============================================================ */
@media (max-width: 640px) {
  .home-page .hero-title {
    font-size: 2rem;
  }
}
</style>
