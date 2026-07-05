<template>
  <div class="about-page">

    <!-- ========================================================= -->
    <!--  HERO – WITH IMPORTED PHOTO                               -->
    <!-- ========================================================= -->
    <section
      class="relative text-white py-20 px-4 overflow-hidden min-h-[60vh] flex items-center"
      :style="{ backgroundImage: `url(${heroImage})` }"
    >
      <!-- Dark overlay for readability -->
      <div class="absolute inset-0 bg-linear-to-t from-primary/30 via-primary/50 to-primary/40"></div>

      <!-- Additional overlay for deeper effect -->
      <div class="absolute inset-0 bg-linear-to-b from-black/60 to-transparent"></div>

      <!-- Decorative circles (subtler) -->
      <div class="absolute -top-20 -right-20 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-20 -left-20 w-80 h-80 bg-tertiary/10 rounded-full blur-3xl"></div>

      <div class="container mx-auto max-w-5xl relative z-10">
        <div class="text-center">
          <span class="inline-block px-4 py-1.5 rounded-full bg-secondary/30 text-secondary text-sm font-medium tracking-wider uppercase mt-8 backdrop-blur-sm border border-white/20">
            About Us
          </span>
          <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Solutions, <br class="hidden sm:block" />
            <span class="text-tertiary">not just staff</span>
          </h1>
          <p class="mt-6 text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Alibfa Solutions LLC is an audit and compliance consulting firm,
            minority‑ and woman‑owned, delivering tailored solutions to
            public agencies, nonprofits, and financial institutions.
          </p>
          <div class="mt-8 flex flex-wrap justify-center gap-3">
            <span class="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> Minority‑owned
            </span>
            <span class="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> Woman‑owned
            </span>
            <span class="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm">
              <i class="bx bx-time-five mr-1 text-secondary"></i> 10+ years of experience
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  KEY FIGURES                                              -->
    <!-- ========================================================= -->
    <section class="py-12 px-4 bg-white border-b border-gray-100">
      <div class="container mx-auto max-w-6xl">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div class="p-6 rounded-2xl bg-primary/10 hover:bg-primary/15 transition-all duration-300 hover:-translate-y-1">
            <div class="text-4xl font-bold text-secondary">10+</div>
            <div class="text-sm text-gray-600 mt-1">Years of experience</div>
          </div>
          <div class="p-6 rounded-2xl bg-primary/10 hover:bg-primary/15 transition-all duration-300 hover:-translate-y-1">
            <div class="text-4xl font-bold text-secondary">3</div>
            <div class="text-sm text-gray-600 mt-1">Sectors served</div>
          </div>
          <div class="p-6 rounded-2xl bg-primary/10 hover:bg-primary/15 transition-all duration-300 hover:-translate-y-1">
            <div class="text-4xl font-bold text-secondary">4</div>
            <div class="text-sm text-gray-600 mt-1">Areas of expertise</div>
          </div>
          <div class="p-6 rounded-2xl bg-primary/10 hover:bg-primary/15 transition-all duration-300 hover:-translate-y-1">
            <div class="text-4xl font-bold text-secondary">100%</div>
            <div class="text-sm text-gray-600 mt-1">Client satisfaction</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  OUR STORY / PHILOSOPHY                                  -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-senary">
      <div class="container mx-auto max-w-6xl">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
              Our Philosophy
            </span>
            <h2 class="text-3xl md:text-5xl font-bold text-primary leading-tight">
              Restore compliance, <br class="hidden sm:block" />
              <span class="text-secondary">reduce risk</span>
            </h2>
            <p class="mt-4 text-gray-700 leading-relaxed">
              Alibfa Solutions LLC provides targeted audit remediation and
              compliance enhancement services for government agencies,
              nonprofits, and financial institutions.
            </p>
            <div class="mt-6 space-y-3">
              <div class="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
                <i class="bx bx-error-circle text-secondary text-xl mt-0.5"></i>
                <span class="text-gray-700"><strong class="text-primary">Regulatory compliance</strong> gaps</span>
              </div>
              <div class="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
                <i class="bx bx-error-circle text-secondary text-xl mt-0.5"></i>
                <span class="text-gray-700"><strong class="text-primary">Recordkeeping</strong> deficiencies</span>
              </div>
              <div class="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
                <i class="bx bx-error-circle text-secondary text-xl mt-0.5"></i>
                <span class="text-gray-700"><strong class="text-primary">Financial reporting</strong> shortcomings</span>
              </div>
            </div>
          </div>
          <div class="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
            <div class="flex items-center gap-3 mb-6">
              <i class="bx bx-bulb text-3xl text-secondary"></i>
              <h3 class="text-2xl font-bold text-primary">Our Approach</h3>
            </div>
            <p class="text-gray-700 leading-relaxed mb-4">
              Alibfa Solutions implements clearly defined, results‑oriented
              remediation engagements to restore compliance with audit
              requirements and reduce organizational and financial risk
              within agreed timelines.
            </p>
            <div class="bg-tertiary/20 p-4 rounded-xl border border-tertiary/30">
              <p class="text-sm font-medium text-primary flex items-center gap-2">
                <i class="bx bx-check-circle text-secondary"></i>
                Every engagement starts with:
              </p>
              <ul class="mt-2 flex flex-wrap gap-2">
                <span class="px-3 py-1 text-xs rounded-full bg-white shadow-sm">
                  <i class="bx bx-target-lock mr-1 text-secondary"></i> Defined scope
                </span>
                <span class="px-3 py-1 text-xs rounded-full bg-white shadow-sm">
                  <i class="bx bx-list-check mr-1 text-secondary"></i> Agreed deliverables
                </span>
                <span class="px-3 py-1 text-xs rounded-full bg-white shadow-sm">
                  <i class="bx bx-calendar mr-1 text-secondary"></i> Clear timeline
                </span>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  OUR VALUES                                               -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-6xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium tracking-wider uppercase mb-4">
            Our Values
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            What <span class="text-secondary">drives us</span>
          </h2>
          <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Strong principles that guide every engagement.
          </p>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(value, index) in values"
            :key="index"
            class="text-center p-6 rounded-2xl bg-linear-to-br from-primary/5 to-tertiary/10 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group border border-primary/5"
          >
            <div class="w-16 h-16 mx-auto rounded-full bg-secondary/20 flex items-center justify-center group-hover:bg-secondary/40 transition-all duration-300">
              <i :class="value.icon" class="text-3xl text-secondary group-hover:scale-110 transition-transform duration-300"></i>
            </div>
            <h3 class="text-lg font-semibold text-primary mt-4 group-hover:text-secondary transition-colors duration-300">
              {{ value.title }}
            </h3>
            <p class="text-sm text-gray-600 mt-2 leading-relaxed">
              {{ value.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  OUR SECTORS                                              -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-senary">
      <div class="container mx-auto max-w-6xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Our Expertise
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            Areas of <span class="text-secondary">expertise</span>
          </h2>
          <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            We support a wide range of organizations with specific needs.
          </p>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(sector, index) in sectors"
            :key="index"
            class="bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group border-l-4"
            :style="{ borderLeftColor: sector.color }"
          >
            <div class="flex items-start gap-4">
              <i :class="sector.icon" class="text-4xl group-hover:scale-110 transition-transform duration-300" :style="{ color: sector.color }"></i>
              <div>
                <h3 class="text-xl font-semibold text-primary group-hover:text-secondary transition-colors duration-300">
                  {{ sector.title }}
                </h3>
                <p class="text-sm text-gray-600 mt-1 leading-relaxed">
                  {{ sector.description }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Availability -->
        <div class="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          <div class="bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-primary/10 text-center flex items-center justify-center gap-3">
            <i class="bx bx-laptop text-2xl text-secondary"></i>
            <span class="text-gray-700 font-medium">Remote</span>
          </div>
          <div class="bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-primary/10 text-center flex items-center justify-center gap-3">
            <i class="bx bx-building text-2xl text-secondary"></i>
            <span class="text-gray-700 font-medium">On‑site</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  WHY CHOOSE US?                                           -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-5xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium tracking-wider uppercase mb-4">
            Why Alibfa?
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            Results <span class="text-secondary">above all</span>
          </h2>
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          <div
            v-for="(reason, index) in reasons"
            :key="index"
            class="flex items-start gap-4 bg-primary/5 p-5 rounded-2xl hover:bg-primary/10 transition-all duration-300 hover:-translate-y-0.5"
          >
            <span class="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
              <i class="bx bx-check text-secondary text-xl"></i>
            </span>
            <p class="text-gray-700 leading-relaxed">{{ reason }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  OPERATIONAL STRENGTHS + NAICS                            -->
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
                v-for="(point, index) in operationalPoints"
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
    <!--  OUR TEAM – Fanta Cisse                                  -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-4xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium tracking-wider uppercase mb-4">
            Our Team
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            Human <span class="text-secondary">expertise</span>
          </h2>
          <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            An experienced consultant at your service.
          </p>
        </div>

        <div class="bg-linear-to-br from-primary/5 to-tertiary/10 p-8 md:p-12 rounded-3xl border border-primary/10">
          <div class="flex flex-col md:flex-row items-center gap-8">
            <!-- Avatar -->
            <div class="w-32 h-32 md:w-40 md:h-40 rounded-full bg-linear-to-br from-secondary/30 to-secondary/10 flex items-center justify-center border-4 border-secondary/30 shrink-0">
              <span class="text-5xl font-bold text-primary">FC</span>
            </div>
            <!-- Info -->
            <div class="text-center md:text-left">
              <h3 class="text-2xl md:text-3xl font-bold text-primary">Fanta Cisse</h3>
              <p class="text-secondary font-medium">Managing Consultant</p>
              <p class="text-gray-600 mt-2 leading-relaxed max-w-lg">
                With more than 10 years of experience in audit and compliance,
                Fanta helps organizations achieve operational excellence.
              </p>
              <div class="mt-4 flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                <div class="flex items-center gap-2 text-gray-600">
                  <i class="bx bx-map text-secondary"></i>
                  Burtonsville, Maryland
                </div>
                <div class="flex items-center gap-2 text-gray-600">
                  <i class="bx bx-envelope text-secondary"></i>
                  <a href="mailto:fanta@alibfasolutions.com" class="hover:text-primary transition">fanta@alibfasolutions.com</a>
                </div>
                <div class="flex items-center gap-2 text-gray-600">
                  <i class="bx bx-phone text-secondary"></i>
                  <a href="tel:2404770564" class="hover:text-primary transition">240-477-0564</a>
                </div>
              </div>
            </div>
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
          Ready to <span class="text-tertiary">collaborate</span>?
        </h2>
        <p class="text-lg text-white/70 max-w-2xl mx-auto mb-8">
          Let’s discuss your needs and discover how Alibfa Solutions can
          help you achieve compliance and performance.
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <router-link
            to="/contact"
            class="px-8 py-3 rounded-full bg-secondary hover:bg-secondary/80 text-white font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Contact Us
          </router-link>
          <router-link
            to="/services"
            class="px-8 py-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-medium transition-all duration-300 border border-white/20 hover:border-white/40"
          >
            Discover Our Services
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
import heroImage from '@/assets/images/apropos.jpg' // ← replace with your path


const values = [
  {
    icon: 'bx bx-check-shield',
    title: 'Integrity',
    description: 'We act with transparency and ethics in every engagement.'
  },
  {
    icon: 'bx bx-target-lock',
    title: 'Results',
    description: 'Concrete, measurable solutions focused on impact.'
  },
  {
    icon: 'bx bx-user-check',
    title: 'Closeness',
    description: 'Personalized support from start to finish.'
  },
  {
    icon: 'bx bx-rocket',
    title: 'Innovation',
    description: 'Modern approaches and tailored technology tools.'
  }
]


const sectors = [
  {
    icon: 'bx bx-building',
    title: 'Government',
    description: 'Supporting public agencies in meeting regulatory obligations.',
    color: '#292D6C'
  },
  {
    icon: 'bx bx-heart',
    title: 'NGOs & Associations',
    description: 'Helping nonprofits achieve compliant management.',
    color: '#47B06E'
  },
  {
    icon: 'bx bx-coin-stack',
    title: 'Financial Services',
    description: 'Expertise for financial institutions facing compliance challenges.',
    color: '#7B7FA1'
  }
]

const reasons = [
  'Results first – not hourly billing.',
  'High‑level expertise on every project.',
  'Clear deliverables tailored for decision‑makers.',
  'Practical support from beginning to end.',
  'Strong knowledge of the public sector and nonprofits.',
  'More than 10 years of recognized audit experience.'
]

const operationalPoints = [
  'Independent and objective assessments.',
  'Results‑driven approach.',
  'Technology‑assisted document analysis.',
  'Clear reports adapted to the audience.',
  'Fast, efficient, and responsive project execution.'
]

const naicsCodes = [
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

.about-page section {
  animation: fade-in-up 0.8s ease-out forwards;
}

/* ============================================================
   RESPONSIVE
   ============================================================ */
@media (max-width: 640px) {
  .about-page .hero-title {
    font-size: 2rem;
  }
}
</style>
