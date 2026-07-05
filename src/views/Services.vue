<template>
  <div class="services-page">

    <!-- ========================================================= -->
    <!--  HERO – VISIBLE IMAGE, LIGHT OVERLAY                      -->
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
            Tailored <br class="hidden sm:block" />
            <span class="text-tertiary">solutions</span>
          </h1>
          <p class="mt-6 text-lg md:text-xl text-white/95 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
            Alibfa Solutions offers audit, compliance, and advisory services
            to restore confidence and optimize your processes.
          </p>
          <div class="mt-8 flex flex-wrap justify-center gap-3">
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> 10+ years of expertise
            </span>
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> Results‑driven approach
            </span>
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> Full support
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  GENERAL INTRODUCTION                                     -->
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
          Alibfa Solutions provides financial oversight, audit, and advisory services
          to government agencies, nonprofit organizations, and financial institutions.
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
            <p class="text-sm font-medium text-primary mt-1">Financial Services</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  4 SERVICE AREAS (detailed cards)                        -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-senary">
      <div class="container mx-auto max-w-6xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Our areas of expertise
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            Key <span class="text-secondary">service areas</span>
          </h2>
          <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Tailored engagements to restore compliance and reduce risk.
          </p>
        </div>

        <div class="grid sm:grid-cols-2 gap-8">
          <div
            v-for="(service, index) in services"
            :key="index"
            class="bg-white p-8 rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group border-l-4"
            :style="{ borderLeftColor: service.color }"
          >
            <div class="flex items-start gap-4">
              <i :class="service.icon" class="text-5xl group-hover:scale-110 transition-transform duration-300" :style="{ color: service.color }"></i>
              <div>
                <h3 class="text-2xl font-bold text-primary group-hover:text-secondary transition-colors duration-300">
                  {{ service.title }}
                </h3>
                <p class="text-sm text-gray-600 mt-2 leading-relaxed">
                  {{ service.description }}
                </p>
                <ul class="mt-3 space-y-1.5 text-sm text-gray-600">
                  <li v-for="(item, idx) in service.items" :key="idx" class="flex items-start gap-2">
                    <i class="bx bx-check-circle text-secondary text-base mt-0.5"></i>
                    <span>{{ item }}</span>
                  </li>
                </ul>
                <div class="mt-4 p-3 bg-primary/5 rounded-xl border border-primary/10">
                  <p class="text-xs font-medium text-primary">
                    <i class="bx bx-bullseye text-secondary mr-1"></i>
                    Objective: {{ service.objective }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  OPERATIONAL STRENGTHS                                    -->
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
    <!--  HOW WE WORK & CONTRACT TYPES                             -->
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
    <!--  NAICS CODES                                              -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-6xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Classification
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            <span class="text-secondary">NAICS</span> codes
          </h2>
          <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Our activity is referenced under the following codes.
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
    <!--  CALL TO ACTION                                           -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-primary text-white">
      <div class="container mx-auto max-w-4xl text-center">
        <h2 class="text-3xl md:text-5xl font-bold mb-4">
          Ready to <span class="text-tertiary">optimize</span> your processes?
        </h2>
        <p class="text-lg text-white/70 max-w-2xl mx-auto mb-8">
          Contact us today to discuss your needs and discover how Alibfa Solutions
          can support you.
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
// ==============================================================
// 1. IMPORT THE HERO IMAGE
// ==============================================================
import heroImage from '@/assets/images/decouverte.jpg' // ← replace with your path

// ==============================================================
// 2. TYPED DATA
// ==============================================================

interface Service {
  icon: string
  title: string
  description: string
  items: string[]
  objective: string
  color: string
}

const services: Service[] = [
  {
    icon: 'bx bx-bar-chart-alt-2',
    title: 'Internal Audit & Financial Review',
    description: 'Full planning, transaction testing, weakness identification, and actionable reports.',
    items: [
      'Complete internal audit planning',
      'Financial document review and testing',
      'Identification of control weaknesses',
      'Reports with concrete recommendations'
    ],
    objective: 'Identify what works and fix what doesn’t.',
    color: '#47B06E'
  },
  {
    icon: 'bx bx-search-alt',
    title: 'Compliance Monitoring & Control Assessment',
    description: 'Requirements mapping, policy and procedure evaluation, reconciliation testing.',
    items: [
      'Mapping of regulatory requirements',
      'Assessment of policies and procedures',
      'Verification of program records',
      'Payment reconciliation testing'
    ],
    objective: 'Strengthen compliance before the auditors arrive.',
    color: '#292D6C'
  },
  {
    icon: 'bx bx-check-circle',
    title: 'Audit Preparation & Organizational Readiness',
    description: 'Readiness assessment, document organization, and training.',
    items: [
      'Readiness evaluation',
      'Document organization and verification',
      'Staff training and support',
      'Management presentation'
    ],
    objective: 'Approach every audit with confidence and peace of mind.',
    color: '#7B7FA1'
  },
  {
    icon: 'bx bx-shield-quarter',
    title: 'Risk Management & Strategic Advisory',
    description: 'Risk identification and prioritization, remediation plans, and policy drafting.',
    items: [
      'Organizational risk identification',
      'Financial exposure analysis',
      'Remediation plan development',
      'Internal policy drafting'
    ],
    objective: 'Turn risk management into a true performance lever.',
    color: '#ABD9BC'
  }
]

const operationalPoints: string[] = [
  'Independent and objective assessments.',
  'Results‑driven approach.',
  'Technology‑assisted document analysis.',
  'Clear reports adapted to the audience.',
  'Fast, efficient, and responsive project execution.'
]

const contractTypes: string[] = [
  'Contracts below the micro‑purchase threshold',
  'Simplified acquisition procedures',
  'Sole‑source or limited‑competition contracts',
  'Task orders and blanket purchase agreements (BPAs)'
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
  { code: '518210', label: 'Data Processing, Hosting, and Related Services', color: '#ABD9BC' }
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

.services-page section {
  animation: fade-in-up 0.8s ease-out forwards;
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
