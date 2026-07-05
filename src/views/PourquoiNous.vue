<template>
  <div class="why-page">

    <!-- ========================================================= -->
    <!--  HERO – WITH IMPORTED PHOTO                               -->
    <!-- ========================================================= -->
    <section
      class="relative text-white px-4 overflow-hidden min-h-[70vh] md:min-h-[80vh] flex items-center bg-primary/10"
    >
      <div class="absolute inset-0 w-full h-full">
        <img
          :src="heroImage"
          alt="Alibfa Solutions - Why us"
          class="w-full h-full object-cover object-center"
        />
      </div>

      <div class="absolute inset-0 bg-linear-to-t from-primary/40 via-primary/20 to-transparent"></div>
      <div class="absolute inset-0 bg-linear-to-b from-black/40 to-transparent"></div>

      <div class="absolute -top-20 -right-20 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-20 -left-20 w-80 h-80 bg-tertiary/5 rounded-full blur-3xl"></div>

      <div class="container mx-auto max-w-5xl relative z-10 py-12">
        <div class="text-center">
          <span class="inline-block px-4 py-1.5 rounded-full bg-secondary/40 text-white text-sm font-medium tracking-wider uppercase mt-8 backdrop-blur-sm border border-white/20">
            Why Alibfa?
          </span>
          <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight drop-shadow-lg">
            Results <br class="hidden sm:block" />
            <span class="text-tertiary">above all</span>
          </h1>
          <p class="mt-6 text-lg md:text-xl text-white/95 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
            Discover what makes Alibfa Solutions strong: recognized expertise,
            a results‑driven approach, and tailored support.
          </p>
          <div class="mt-8 flex flex-wrap justify-center gap-3">
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> 10+ years of expertise
            </span>
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> Concrete results
            </span>
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> Full support
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  INTRODUCTION                                             -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-5xl text-center">
        <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
          Our commitment
        </span>
        <h2 class="text-3xl md:text-5xl font-bold text-primary">
          Why <span class="text-secondary">choose Alibfa Solutions</span>?
        </h2>
        <p class="mt-4 text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          We are not just a provider. We are a strategic partner who helps you
          turn constraints into opportunities.
        </p>
        <div class="mt-8 flex flex-wrap justify-center gap-4">
          <div class="bg-senary p-4 rounded-xl flex items-center gap-3">
            <i class="bx bx-award text-2xl text-secondary"></i>
            <span class="text-sm font-medium text-gray-700">Minority &amp; Woman-owned</span>
          </div>
          <div class="bg-senary p-4 rounded-xl flex items-center gap-3">
            <i class="bx bx-time-five text-2xl text-secondary"></i>
            <span class="text-sm font-medium text-gray-700">10+ years of experience</span>
          </div>
          <div class="bg-senary p-4 rounded-xl flex items-center gap-3">
            <i class="bx bx-check-circle text-2xl text-secondary"></i>
            <span class="text-sm font-medium text-gray-700">100% client satisfaction</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  REASONS TO CHOOSE ALIBFA – 6 cards                       -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-senary">
      <div class="container mx-auto max-w-6xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Our strengths
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            6 reasons to <span class="text-secondary">trust us</span>
          </h2>
          <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Solid principles that guide every engagement.
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(reason, index) in reasons"
            :key="index"
            class="bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group border-t-4"
            :style="{ borderTopColor: reason.color }"
          >
            <div class="flex items-center gap-3 mb-3">
              <i :class="reason.icon" class="text-3xl" :style="{ color: reason.color }"></i>
              <span class="text-sm font-bold text-primary group-hover:text-secondary transition-colors duration-300">
                {{ index + 1 }}
              </span>
            </div>
            <h3 class="text-lg font-bold text-primary group-hover:text-secondary transition-colors duration-300">
              {{ reason.title }}
            </h3>
            <p class="text-sm text-gray-600 mt-2 leading-relaxed">
              {{ reason.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  TESTIMONIALS / KEY FIGURES                               -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-6xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium tracking-wider uppercase mb-4">
            Key figures
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            Alibfa in <span class="text-secondary">a few numbers</span>
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(stat, index) in stats"
            :key="index"
            class="text-center p-6 rounded-2xl bg-primary/5 hover:bg-primary/10 transition-all duration-300 hover:-translate-y-1"
          >
            <div class="text-4xl md:text-5xl font-bold text-secondary">{{ stat.value }}</div>
            <div class="text-sm text-gray-600 mt-1">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  OPERATIONAL STRENGTHS                                     -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-primary/5">
      <div class="container mx-auto max-w-6xl">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
              Operational
            </span>
            <h2 class="text-3xl md:text-4xl font-bold text-primary leading-tight">
              Operational <span class="text-secondary">strengths</span>
            </h2>
            <p class="mt-4 text-gray-600 leading-relaxed">
              Our approach is guided by solid principles that ensure the effectiveness
              and quality of our services.
            </p>
            <ul class="mt-6 space-y-3">
              <li
                v-for="(point, index) in operationalPoints"
                :key="index"
                class="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
              >
                <i class="bx bx-check-circle text-secondary text-xl mt-0.5"></i>
                <span class="text-gray-700">{{ point }}</span>
              </li>
            </ul>
          </div>
          <div class="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
            <div class="flex items-center gap-3 mb-6">
              <i class="bx bx-rocket text-3xl text-secondary"></i>
              <h3 class="text-2xl font-bold text-primary">Our difference</h3>
            </div>
            <ul class="space-y-4">
              <li class="flex items-start gap-3">
                <span class="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center shrink-0 mt-0.5">
                  <i class="bx bx-check text-secondary text-sm"></i>
                </span>
                <span class="text-gray-700"><strong>Results first</strong> – No hourly billing</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center shrink-0 mt-0.5">
                  <i class="bx bx-check text-secondary text-sm"></i>
                </span>
                <span class="text-gray-700"><strong>High‑level expertise</strong> – On every project</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center shrink-0 mt-0.5">
                  <i class="bx bx-check text-secondary text-sm"></i>
                </span>
                <span class="text-gray-700"><strong>Clear deliverables</strong> – Tailored for decision‑makers</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center shrink-0 mt-0.5">
                  <i class="bx bx-check text-secondary text-sm"></i>
                </span>
                <span class="text-gray-700"><strong>Practical support</strong> – From start to finish</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center shrink-0 mt-0.5">
                  <i class="bx bx-check text-secondary text-sm"></i>
                </span>
                <span class="text-gray-700"><strong>Knowledge of the public sector</strong> – And NGOs</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center shrink-0 mt-0.5">
                  <i class="bx bx-check text-secondary text-sm"></i>
                </span>
                <span class="text-gray-700"><strong>10+ years of experience</strong> – Recognized in audit</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  TESTIMONIAL / CONSULTANT'S VOICE                         -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-4xl">
        <div class="bg-linear-to-br from-primary/5 to-tertiary/10 p-8 md:p-12 rounded-3xl border border-primary/10">
          <div class="flex flex-col md:flex-row items-center gap-8">
            <div class="w-24 h-24 md:w-32 md:h-32 rounded-full bg-linear-to-br from-secondary/30 to-secondary/10 flex items-center justify-center border-4 border-secondary/30 shrink-0">
              <span class="text-4xl md:text-5xl font-bold text-primary">FC</span>
            </div>
            <div class="text-center md:text-left">
              <div class="flex items-center gap-2 text-secondary mb-2">
                <i class="bx bxs-quote-left text-2xl"></i>
                <i class="bx bxs-quote-right text-2xl"></i>
              </div>
              <p class="text-gray-700 leading-relaxed text-lg italic">
                "At Alibfa Solutions, we believe every organization deserves tailored solutions,
                not generic answers. Our commitment is to bring high‑level expertise, focused
                on concrete and measurable results."
              </p>
              <p class="mt-4 font-semibold text-primary">Fanta Cisse</p>
              <p class="text-sm text-gray-500">Managing Consultant, Alibfa Solutions LLC</p>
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
          Convinced by <span class="text-tertiary">our approach</span>?
        </h2>
        <p class="text-lg text-white/70 max-w-2xl mx-auto mb-8">
          Let’s discuss your needs and see how we can help you achieve compliance
          and performance.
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
            Discover our services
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
import heroImage from '@/assets/images/seancedetravail.jpg' // ← replace with your path

// ==============================================================
// 2. TYPED DATA
// ==============================================================

interface Reason {
  icon: string
  title: string
  description: string
  color: string
}

const reasons: Reason[] = [
  {
    icon: 'bx bx-target-lock',
    title: 'Results first',
    description: 'We don’t bill by the hour. We commit to concrete, measurable outcomes.',
    color: '#47B06E'
  },
  {
    icon: 'bx bx-star',
    title: 'High‑level expertise',
    description: 'Every project benefits from deep expertise, with experienced and specialized consultants.',
    color: '#292D6C'
  },
  {
    icon: 'bx bx-file',
    title: 'Clear and tailored deliverables',
    description: 'Our reports and recommendations are designed for leaders – clear, concise, and actionable.',
    color: '#7B7FA1'
  },
  {
    icon: 'bx bx-handshake',
    title: 'Practical support',
    description: 'We are with you from start to finish, ensuring effective and seamless implementation.',
    color: '#ABD9BC'
  },
  {
    icon: 'bx bx-briefcase',
    title: 'Knowledge of the public sector',
    description: 'We understand the specificities of public agencies and nonprofit organizations.',
    color: '#47B06E'
  },
  {
    icon: 'bx bx-history',
    title: 'More than 10 years of experience',
    description: 'A solid reputation in audit, compliance, and advisory services.',
    color: '#292D6C'
  }
]

interface Stat {
  value: string
  label: string
}

const stats: Stat[] = [
  { value: '10+', label: 'Years of experience' },
  { value: '3', label: 'Sectors served' },
  { value: '4', label: 'Areas of expertise' },
  { value: '100%', label: 'Client satisfaction' }
]

const operationalPoints: string[] = [
  'Independent and objective assessments.',
  'Results‑driven approach.',
  'Technology‑assisted document analysis.',
  'Clear reports adapted to the audience.',
  'Fast, efficient, and responsive project execution.'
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

.why-page section {
  animation: fade-in-up 0.8s ease-out forwards;
}

/* ============================================================
   RESPONSIVE
   ============================================================ */
@media (max-width: 640px) {
  .why-page .hero-title {
    font-size: 2rem;
  }
}
</style>
