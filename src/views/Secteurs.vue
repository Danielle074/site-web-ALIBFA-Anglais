<template>
  <div class="sectors-page">

    <!-- ========================================================= -->
    <!--  HERO – WITH IMPORTED PHOTO                               -->
    <!-- ========================================================= -->
    <section
      class="relative text-white px-4 overflow-hidden min-h-[70vh] md:min-h-[80vh] flex items-center bg-primary/10"
    >
      <div class="absolute inset-0 w-full h-full">
        <img
          :src="heroImage"
          alt="Alibfa Solutions - Sectors"
          class="w-full h-full object-cover object-center"
        />
      </div>

      <div class="absolute inset-0 bg-linear-to-t from-primary/40 via-primary/20 to-transparent"></div>
      <div class="absolute inset-0 bg-linear-to-b from-black/30 to-transparent"></div>

      <div class="absolute -top-20 -right-20 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-20 -left-20 w-80 h-80 bg-tertiary/5 rounded-full blur-3xl"></div>

      <div class="container mx-auto max-w-5xl relative z-10 py-12">
        <div class="text-center">
          <span class="inline-block px-4 py-1.5 rounded-full bg-secondary/40 text-white text-sm font-medium tracking-wider uppercase mt-8 backdrop-blur-sm border border-white/20">
            Our expertise
          </span>
          <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight drop-shadow-lg">
            Sectors <br class="hidden sm:block" />
            <span class="text-tertiary">we serve</span>
          </h1>
          <p class="mt-6 text-lg md:text-xl text-white/95 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
            We support government agencies, nonprofit organizations, and financial
            institutions in their audit and compliance challenges.
          </p>
          <div class="mt-8 flex flex-wrap justify-center gap-3">
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> 3 key sectors
            </span>
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> Recognized expertise
            </span>
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> Tailored approach
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  INTRODUCTION – Why these sectors?                        -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-5xl text-center">
        <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
          Our audience
        </span>
        <h2 class="text-3xl md:text-5xl font-bold text-primary">
          Diverse <span class="text-secondary">organizations</span>
        </h2>
        <p class="mt-4 text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Alibfa Solutions works with organizations with specific needs,
          delivering tailored solutions for each sector.
        </p>
        <div class="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div
            v-for="(sector, index) in sectorHighlights"
            :key="index"
            class="bg-primary/5 p-6 rounded-2xl border border-primary/10 hover:bg-primary/10 transition-all duration-300 hover:-translate-y-1"
          >
            <i :class="sector.icon" class="text-4xl text-secondary mb-3"></i>
            <h3 class="text-lg font-bold text-primary">{{ sector.title }}</h3>
            <p class="text-sm text-gray-600 mt-1">{{ sector.subtitle }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  DETAILED SECTORS                                        -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-senary">
      <div class="container mx-auto max-w-6xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Areas of intervention
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            Three <span class="text-secondary">sectors</span>, one expertise
          </h2>
          <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Discover how we support each sector with targeted services.
          </p>
        </div>

        <div class="space-y-12">
          <div
            v-for="(sector, index) in sectors"
            :key="index"
            class="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
          >
            <div class="grid md:grid-cols-5 gap-0">
              <!-- Colored strip on the left -->
              <div class="md:col-span-1 hidden md:block" :style="{ backgroundColor: sector.color }"></div>
              <!-- Content -->
              <div class="md:col-span-4 p-8 md:p-10">
                <div class="flex items-start gap-4">
                  <i :class="sector.icon" class="text-5xl" :style="{ color: sector.color }"></i>
                  <div class="flex-1">
                    <div class="flex flex-wrap items-center gap-3 mb-2">
                      <h3 class="text-2xl md:text-3xl font-bold text-primary">{{ sector.title }}</h3>
                      <span class="px-3 py-1 text-xs rounded-full" :style="{ backgroundColor: sector.color + '20', color: sector.color }">
                        {{ sector.badge }}
                      </span>
                    </div>
                    <p class="text-gray-700 leading-relaxed">{{ sector.description }}</p>
                    <div class="mt-4 grid sm:grid-cols-2 gap-3">
                      <div
                        v-for="(point, idx) in sector.points"
                        :key="idx"
                        class="flex items-start gap-2 text-sm text-gray-600"
                      >
                        <i class="bx bx-check-circle text-secondary text-base mt-0.5"></i>
                        <span>{{ point }}</span>
                      </div>
                    </div>
                    <div class="mt-4 p-3 bg-primary/5 rounded-xl border border-primary/10">
                      <p class="text-xs font-medium text-primary">
                        <i class="bx bx-bullseye text-secondary mr-1"></i>
                        {{ sector.objective }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  AVAILABILITY & CONTRACT TYPES                            -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-6xl">
        <div class="grid md:grid-cols-2 gap-12">
          <!-- Availability -->
          <div>
            <span class="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium tracking-wider uppercase mb-4">
              Availability
            </span>
            <h3 class="text-2xl font-bold text-primary mb-4">
              Where do we work?
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="bg-primary/5 p-6 rounded-2xl text-center hover:bg-primary/10 transition-all duration-300 border border-primary/10">
                <i class="bx bx-laptop text-4xl text-secondary"></i>
                <p class="text-lg font-semibold text-primary mt-2">Remote</p>
                <p class="text-sm text-gray-600">From anywhere</p>
              </div>
              <div class="bg-primary/5 p-6 rounded-2xl text-center hover:bg-primary/10 transition-all duration-300 border border-primary/10">
                <i class="bx bx-building text-4xl text-secondary"></i>
                <p class="text-lg font-semibold text-primary mt-2">On‑site</p>
                <p class="text-sm text-gray-600">At your location</p>
              </div>
            </div>
            <p class="mt-4 text-sm text-gray-600 text-center">
              <i class="bx bx-map text-secondary mr-1"></i>
              Based in Burtonsville, Maryland – Nationwide coverage
            </p>
          </div>

          <!-- Contract types -->
          <div>
            <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
              Contracts
            </span>
            <h3 class="text-2xl font-bold text-primary mb-4">
              Types we support
            </h3>
            <ul class="space-y-3">
              <li
                v-for="(contract, index) in contractTypes"
                :key="index"
                class="flex items-start gap-3 bg-senary p-4 rounded-xl hover:bg-primary/10 transition-all duration-300"
              >
                <i class="bx bx-check-circle text-secondary text-xl mt-0.5"></i>
                <span class="text-gray-700">{{ contract }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  CORE POSITIONING                                         -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-primary/5">
      <div class="container mx-auto max-w-4xl text-center">
        <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
          Our positioning
        </span>
        <h2 class="text-3xl md:text-5xl font-bold text-primary">
          Alibfa Solutions <span class="text-secondary">does not provide staff</span>
        </h2>
        <p class="mt-4 text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
          We deliver concrete, results‑oriented <strong class="text-primary">solutions</strong>
          to restore compliance and reduce risk within agreed timelines.
        </p>
        <div class="mt-8 flex flex-wrap justify-center gap-4">
          <div class="bg-white p-4 rounded-xl shadow-sm border border-primary/10 flex items-center gap-3">
            <i class="bx bx-target-lock text-2xl text-secondary"></i>
            <span class="text-sm font-medium text-gray-700">Defined scope</span>
          </div>
          <div class="bg-white p-4 rounded-xl shadow-sm border border-primary/10 flex items-center gap-3">
            <i class="bx bx-list-check text-2xl text-secondary"></i>
            <span class="text-sm font-medium text-gray-700">Agreed deliverables</span>
          </div>
          <div class="bg-white p-4 rounded-xl shadow-sm border border-primary/10 flex items-center gap-3">
            <i class="bx bx-calendar text-2xl text-secondary"></i>
            <span class="text-sm font-medium text-gray-700">Clear timeline</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  CALL TO ACTION                                           -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-primary text-white">
      <div class="container mx-auto max-w-4xl text-center">
        <h2 class="text-3xl md:text-5xl font-bold mb-4">
          Do you fit <span class="text-tertiary">one of these sectors</span>?
        </h2>
        <p class="text-lg text-white/70 max-w-2xl mx-auto mb-8">
          Let’s discuss your specific needs and discover how Alibfa Solutions
          can help you achieve compliance and performance.
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <router-link
            to="/contact"
            class="px-8 py-3 rounded-full bg-secondary hover:bg-secondary/80 text-white font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Contact us
          </router-link>
          <router-link
            to="/services"
            class="px-8 py-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-medium transition-all duration-300 border border-white/20 hover:border-white/40"
          >
            View our services
          </router-link>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup lang="ts">
// ==============================================================
// 1. IMPORT THE HERO IMAGE
// ==============================================================
import heroImage from '@/assets/images/illustration.jpg' // ← replace with your path

// ==============================================================
// 2. TYPED DATA
// ==============================================================

interface SectorHighlight {
  icon: string
  title: string
  subtitle: string
}

const sectorHighlights: SectorHighlight[] = [
  {
    icon: 'bx bx-building',
    title: 'Government',
    subtitle: 'Public agencies'
  },
  {
    icon: 'bx bx-heart',
    title: 'NGOs / Associations',
    subtitle: 'Nonprofit organizations'
  },
  {
    icon: 'bx bx-coin-stack',
    title: 'Financial Services',
    subtitle: 'Financial institutions'
  }
]

interface Sector {
  icon: string
  title: string
  badge: string
  description: string
  points: string[]
  objective: string
  color: string
}

const sectors: Sector[] = [
  {
    icon: 'bx bx-building',
    title: 'Government',
    badge: 'Public agencies',
    description: 'Support for government entities in meeting regulatory requirements, optimizing audit processes, and managing institutional risks.',
    points: [
      'Regulatory compliance',
      'Performance auditing',
      'Grant management',
      'Financial reporting'
    ],
    objective: 'Strengthen transparency and efficiency of public services.',
    color: '#292D6C'
  },
  {
    icon: 'bx bx-heart',
    title: 'NGOs & Associations',
    badge: 'Nonprofit organizations',
    description: 'Helping associations achieve rigorous financial management, legal compliance, and smooth audit readiness.',
    points: [
      'Internal controls',
      'Fund tracking',
      'Audit preparation',
      'Risk management'
    ],
    objective: 'Ensure the sustainability and credibility of social missions.',
    color: '#47B06E'
  },
  {
    icon: 'bx bx-coin-stack',
    title: 'Financial Services',
    badge: 'Financial institutions',
    description: 'Expertise for banks, insurers, and other financial players facing compliance, fraud prevention, and risk management challenges.',
    points: [
      'Financial compliance',
      'Internal audit',
      'Risk management',
      'Process control'
    ],
    objective: 'Strengthen trust and financial performance.',
    color: '#7B7FA1'
  }
]

const contractTypes: string[] = [
  'Contracts below the micro‑purchase threshold',
  'Simplified acquisition procedures',
  'Sole‑source or limited‑competition contracts',
  'Task orders and blanket purchase agreements (BPAs)'
]
</script>

<style scoped>
/* ============================================================
   ANIMATIONS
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

.sectors-page section {
  animation: fade-in-up 0.8s ease-out forwards;
}

/* ============================================================
   RESPONSIVE
   ============================================================ */
@media (max-width: 640px) {
  .sectors-page .hero-title {
    font-size: 2rem;
  }
}
</style>
