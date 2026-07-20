<template>
  <div class="services-page">

    <!-- ========================================================= -->
    <!--  HERO – VISIBLE IMAGE, LIGHT OVERLAY                     -->
    <!-- ========================================================= -->
    <section
      class="relative text-white px-4 overflow-hidden min-h-[70vh] md:min-h-[80vh] flex items-center bg-primary/10"
    >
      <!-- Image container -->
      <div class="absolute inset-0 w-full h-full">
        <img
          :src="heroImage"
          alt="Alibfa Solutions - Services"
          class="w-full h-full object-cover object-center"
        />
      </div>

      <!-- Very light overlay for readability -->
      <div class="absolute inset-0 bg-linear-to-t from-primary/40 via-primary/20 to-transparent"></div>
      <div class="absolute inset-0 bg-linear-to-b from-black/50 to-transparent"></div>

      <!-- Decorative circles (very subtle) -->
      <div class="absolute -top-20 -right-20 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-20 -left-20 w-80 h-80 bg-tertiary/5 rounded-full blur-3xl"></div>

      <div class="container mx-auto max-w-5xl relative z-10 py-12">
        <div class="text-center">
          <span class="inline-block px-4 py-1.5 rounded-full bg-secondary/40 text-white text-sm font-medium tracking-wider uppercase mt-8 backdrop-blur-sm border border-white/20">
            Our services
          </span>
          <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight drop-shadow-lg">
            <span class="text-tertiary">Tailored</span> <br class="hidden sm:block" />
            solutions
          </h1>
          <p class="mt-6 text-lg md:text-xl text-white/95 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
            Alibfa Solutions provides audit, compliance and advisory engagements
            to restore confidence and optimise your processes.
          </p>
          <div class="mt-8 flex flex-wrap justify-center gap-3">
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> 10+ years of expertise
            </span>
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> Results‑driven approach
            </span>
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> End‑to‑end support
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  GENERAL PRESENTATION                                   -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-5xl text-center">
        <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
          Our offering
        </span>
        <h2 class="text-3xl md:text-5xl font-bold text-primary">
          Targeted services for <span class="text-secondary">your challenges</span>
        </h2>
        <p class="mt-4 text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Alibfa Solutions provides financial oversight, audit and advisory services
          to government agencies, non‑profit organisations and financial institutions.
        </p>
        <div class="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          <div class="bg-primary/5 p-4 rounded-xl border border-primary/10">
            <i class="bx bx-building text-3xl text-secondary"></i>
            <p class="text-sm font-medium text-primary mt-1">Government</p>
          </div>
          <div class="bg-primary/5 p-4 rounded-xl border border-primary/10">
            <i class="bx bx-heart text-3xl text-secondary"></i>
            <p class="text-sm font-medium text-primary mt-1">NGOs / Associations</p>
          </div>
          <div class="bg-primary/5 p-4 rounded-xl border border-primary/10">
            <i class="bx bx-coin-stack text-3xl text-secondary"></i>
            <p class="text-sm font-medium text-primary mt-1">Financial services</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  4 SERVICE AREAS – IMAGE & MODAL VERSION                 -->
    <!-- ========================================================= -->
    <section class="py-24 px-6 md:px-12 relative overflow-hidden" style="background: linear-gradient(135deg, var(--color-senary) 0%, var(--color-quinary) 100%);">
      <!-- Decorative effects -->
      <div class="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5" style="background-color: var(--color-primary);"></div>
      <div class="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-5" style="background-color: var(--color-primary);"></div>

      <div class="max-w-7xl mx-auto text-center relative z-10">
        <div class="mb-12">
          <span class="inline-block px-4 py-1 rounded-full text-xs font-semibold tracking-wider mb-4" style="background-color: rgba(41, 45, 108, 0.1); color: var(--color-primary);">
            Our areas of expertise
          </span>
          <h2 class="text-4xl md:text-5xl font-extrabold mb-4" style="color: var(--color-primary);">
            Key <span style="color: var(--color-secondary);">service areas</span>
          </h2>
          <div class="w-20 h-1 mx-auto rounded-full" style="background-color: var(--color-primary);"></div>
          <p class="text-gray-600 mt-6 max-w-2xl mx-auto">
            Tailored engagements to restore compliance and reduce risks.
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
              <!-- Display objective -->
              <div class="mt-6 p-4 bg-primary/5 rounded-xl border border-primary/10">
                <p class="text-sm font-medium text-primary">
                  <i class="bx bx-bullseye text-secondary mr-1"></i>
                  Objective: {{ selectedService.objective }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </section>

    <!-- ========================================================= -->
    <!--  OPERATIONAL STRENGTHS                                  -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-6xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium tracking-wider uppercase mb-4">
            Why Alibfa
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            Results <span class="text-secondary">above all</span>
          </h2>
          <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Our approach is guided by strong principles that make the difference.
          </p>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(point, index) in operationalPoints"
            :key="index"
            class="bg-primary/5 p-6 rounded-2xl hover:bg-primary/10 transition-all duration-300 hover:-translate-y-1 border border-primary/5"
          >
            <i class="bx bx-check-circle text-secondary text-2xl mb-3"></i>
            <p class="text-gray-700 leading-relaxed">{{ point }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  HOW WE WORK & CONTRACT TYPES                           -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-senary">
      <div class="container mx-auto max-w-6xl">
        <div class="grid lg:grid-cols-2 gap-12">
          <div>
            <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
              How we work
            </span>
            <h3 class="text-2xl font-bold text-primary mb-4">
              Contract types we support
            </h3>
            <ul class="space-y-3">
              <li
                v-for="(contract, index) in contractTypes"
                :key="index"
                class="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
              >
                <i class="bx bx-check-circle text-secondary text-xl mt-0.5"></i>
                <span class="text-gray-700">{{ contract }}</span>
              </li>
            </ul>
          </div>
          <div>
            <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
              Process
            </span>
            <h3 class="text-2xl font-bold text-primary mb-4">
              Every engagement starts with:
            </h3>
            <div class="flex flex-col gap-3">
              <div
                v-for="(step, index) in missionSteps"
                :key="index"
                class="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
              >
                <span class="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold shrink-0">
                  {{ index + 1 }}
                </span>
                <span class="text-gray-700 font-medium">{{ step }}</span>
              </div>
            </div>
            <div class="mt-6 p-4 bg-primary/10 rounded-xl border border-primary/20 text-center">
              <p class="text-sm text-primary font-medium">
                <i class="bx bx-time-five mr-1"></i> Agreed timelines and clear deliverables
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  NAICS CODES                                            -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-6xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Classification
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            <span class="text-secondary">NAICS</span> Codes
          </h2>
          <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Our business is referenced under the following codes.
          </p>
        </div>

        <div class="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
          <div
            v-for="(code, index) in naicsCodes"
            :key="index"
            class="bg-primary/5 p-5 rounded-2xl hover:bg-primary/10 transition-all duration-300 hover:-translate-y-1 border-l-4"
            :style="{ borderLeftColor: code.color }"
          >
            <div class="font-mono text-lg font-bold text-primary">{{ code.code }}</div>
            <div class="text-sm text-gray-600">{{ code.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  CALL TO ACTION                                          -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-primary text-white">
      <div class="container mx-auto max-w-4xl text-center">
        <h2 class="text-3xl md:text-5xl font-bold mb-4">
          Ready to <span class="text-tertiary">optimise</span> your processes?
        </h2>
        <p class="text-lg text-white/70 max-w-2xl mx-auto mb-8">
          Contact us today to discuss your needs and discover how Alibfa Solutions can support you.
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <router-link
            to="/contact"
            class="px-8 py-3 rounded-full bg-secondary hover:bg-secondary/80 text-white font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Request a consultation
          </router-link>
          <router-link
            to="/about"
            class="px-8 py-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-medium transition-all duration-300 border border-white/20 hover:border-white/40"
          >
            Learn more
          </router-link>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// ==============================================================
// 1. IMPORT HERO IMAGE
// ==============================================================
import heroImage from '@/assets/images/decouverte.jpg' // ← replace with your path

// ==============================================================
// 2. IMPORT SERVICE IMAGES
//    (replace with your own files)
// ==============================================================
import service1Img from '@/assets/images/header1.jpg'
import service2Img from '@/assets/images/header2.jpg'
import service3Img from '@/assets/images/header3.jpg'
import service4Img from '@/assets/images/illustration.jpg'

// ==============================================================
// 3. TYPED DATA
// ==============================================================

// Interface for service cards (image version)
interface ServiceCard {
  img: string
  title: string
  shortDescription: string
  fullDescription: string
  details: string[]
  objective: string
}

// 4 service cards with images
const serviceCards = ref<ServiceCard[]>([
  {
    img: service1Img,
    title: 'Internal audit & financial review',
    shortDescription: 'Full planning, transaction testing, weakness identification, and actionable reports.',
    fullDescription: 'We conduct comprehensive internal audits, examining your financial and operational processes. We identify gaps, propose corrections, and help you implement robust controls.',
    details: [
      'Comprehensive internal audit planning',
      'Review of financial documents and testing',
      'Identification of control weaknesses',
      'Reports with concrete recommendations'
    ],
    objective: 'Identify what works and correct what doesn’t.'
  },
  {
    img: service2Img,
    title: 'Compliance monitoring & control assessment',
    shortDescription: 'Mapping of requirements, evaluation of policies and procedures, reconciliation testing.',
    fullDescription: 'We help you navigate the maze of regulatory requirements. We map obligations, assess the effectiveness of your internal controls, and strengthen your compliance framework.',
    details: [
      'Mapping of regulatory requirements',
      'Evaluation of policies and procedures',
      'Verification of programme files',
      'Payment reconciliation testing'
    ],
    objective: 'Strengthen compliance before auditors arrive.'
  },
  {
    img: service3Img,
    title: 'Audit preparation & organisational readiness',
    shortDescription: 'Readiness assessment, organisation of supporting documents, and training.',
    fullDescription: 'We prepare you to face external audits with confidence. We assess your readiness, organise your supporting files, and train your teams in best practices.',
    details: [
      'Readiness assessment',
      'Organisation and verification of supporting documents',
      'Staff training and support',
      'Presentation to management'
    ],
    objective: 'Approach every audit with confidence and peace of mind.'
  },
  {
    img: service4Img,
    title: 'Risk management & strategic advisory',
    shortDescription: 'Risk identification and prioritisation, remediation plans, and policy drafting.',
    fullDescription: 'We turn risk management into a true performance driver. We identify key risks, develop action plans, and draft internal policies tailored to your organisation.',
    details: [
      'Identification of organisational risks',
      'Analysis of financial exposure',
      'Development of remediation plans',
      'Drafting of internal policies'
    ],
    objective: 'Turn risk management into a true performance driver.'
  }
])

// Selected service for modal
const selectedService = ref<ServiceCard | null>(null)

// Open modal function
const openServiceCard = (card: ServiceCard) => {
  selectedService.value = card
}

// ==============================================================
// 4. OTHER DATA (unchanged)
// ==============================================================

const operationalPoints: string[] = [
  'Independent and objective assessments.',
  'Results‑based approach.',
  'Technology‑assisted document analysis.',
  'Clear reports adapted to the audience.',
  'Fast, efficient and responsive project execution.'
]

const contractTypes: string[] = [
  'Contracts below the micro‑purchase threshold',
  'Contracts under simplified acquisition procedures',
  'Sole‑source or limited‑competition contracts',
  'Task orders and Blanket Purchase Agreements (BPA)'
]

const missionSteps: string[] = [
  'A clearly defined scope',
  'Agreed deliverables',
  'A precise execution timeline'
]

interface NaicsCode {
  code: string
  label: string
  color: string
}

const naicsCodes: NaicsCode[] = [
  { code: '541611', label: 'Administrative Management and General Management Consulting Services', color: '#47B06E' },
  { code: '541618', label: 'Other Management Consulting Services', color: '#292D6C' },
  { code: '561990', label: 'All Other Support Services', color: '#7B7FA1' },
  { code: '518210', label: 'Data Processing Services', color: '#ABD9BC' }
]
</script>

<style scoped>
/* ============================================================
   PAGE ANIMATIONS
   ============================================================ */

@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.services-page section {
  animation: fade-in-up 0.8s ease-out forwards;
}

/* ============================================================
   MODAL TRANSITIONS
   ============================================================ */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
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
   RESPONSIVE
   ============================================================ */
@media (max-width: 640px) {
  .services-page .hero-title {
    font-size: 2rem;
  }
}
</style>
