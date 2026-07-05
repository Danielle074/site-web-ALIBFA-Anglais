<template>
  <div class="consultation-page">

    <!-- ========================================================= -->
    <!--  HERO – WITH IMPORTED PHOTO                               -->
    <!-- ========================================================= -->
    <section
      class="relative text-white px-4 overflow-hidden min-h-[70vh] md:min-h-[80vh] flex items-center bg-primary/10"
    >
      <div class="absolute inset-0 w-full h-full">
        <img
          :src="heroImage"
          alt="Alibfa Solutions - Consultation"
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
            Free Consultation
          </span>
          <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight drop-shadow-lg">
            A <span class="text-tertiary">tailored</span> <br class="hidden sm:block" />
            consultation
          </h1>
          <p class="mt-6 text-lg md:text-xl text-white/95 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
            Schedule a meeting with our expert to assess your needs,
            identify opportunities, and define the best strategy together.
          </p>
          <div class="mt-8 flex flex-wrap justify-center gap-3">
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> 30 min free
            </span>
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> Flash audit
            </span>
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> No obligation
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  WHY REQUEST A CONSULTATION?                              -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-6xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Why consult?
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            Benefits of an <span class="text-secondary">Alibfa consultation</span>
          </h2>
          <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            An initial meeting to lay the foundation for a successful partnership.
          </p>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(benefit, index) in benefits"
            :key="index"
            class="bg-primary/5 p-6 rounded-2xl hover:bg-primary/10 transition-all duration-300 hover:-translate-y-1 border border-primary/5 text-center group"
          >
            <div class="w-16 h-16 mx-auto rounded-full bg-secondary/20 flex items-center justify-center group-hover:bg-secondary/40 transition-all duration-300">
              <i :class="benefit.icon" class="text-3xl text-secondary"></i>
            </div>
            <h3 class="text-lg font-bold text-primary mt-4 group-hover:text-secondary transition-colors duration-300">
              {{ benefit.title }}
            </h3>
            <p class="text-sm text-gray-600 mt-2 leading-relaxed">
              {{ benefit.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  HOW DOES IT WORK? – 3 STEPS                             -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-senary">
      <div class="container mx-auto max-w-6xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
            The process
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            How does it <span class="text-secondary">work</span>?
          </h2>
          <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Three simple steps to get your project started.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <div
            v-for="(step, index) in steps"
            :key="index"
            class="bg-white p-8 rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group relative"
          >
            <div class="flex items-center gap-4 mb-4">
              <span class="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-xl group-hover:bg-secondary/40 transition-all duration-300 shrink-0">
                {{ index + 1 }}
              </span>
              <h3 class="text-xl font-bold text-primary group-hover:text-secondary transition-colors duration-300">
                {{ step.title }}
              </h3>
            </div>
            <p class="text-gray-600 leading-relaxed">
              {{ step.description }}
            </p>
            <div class="mt-4 p-3 bg-primary/5 rounded-xl border border-primary/10">
              <p class="text-xs text-primary font-medium">
                <i class="bx bx-time-five text-secondary mr-1"></i>
                {{ step.duration }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  CONSULTATION REQUEST FORM                                -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-4xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium tracking-wider uppercase mb-4">
            Request your consultation
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            Let’s <span class="text-secondary">schedule</span>
          </h2>
          <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Fill out the form below and we’ll get back to you promptly.
          </p>
        </div>

        <form @submit.prevent="submitForm" class="bg-senary p-8 md:p-12 rounded-3xl border border-primary/10">
          <div class="grid md:grid-cols-2 gap-6">
            <!-- Full Name -->
            <div>
              <label for="name" class="block text-sm font-medium text-gray-700 mb-2">
                Full Name <span class="text-red-500">*</span>
              </label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                required
                class="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all duration-300 outline-none"
                placeholder="Your name"
              />
            </div>

            <!-- Email -->
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
                Email <span class="text-red-500">*</span>
              </label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                required
                class="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all duration-300 outline-none"
                placeholder="your@email.com"
              />
            </div>
          </div>

          <!-- Phone -->
          <div class="mt-6">
            <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">
              Phone <span class="text-red-500">*</span>
            </label>
            <input
              id="phone"
              v-model="form.phone"
              type="tel"
              required
              class="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all duration-300 outline-none"
              placeholder="+1 240-477-0564"
            />
          </div>

          <!-- Organization -->
          <div class="mt-6">
            <label for="organization" class="block text-sm font-medium text-gray-700 mb-2">
              Organization / Company <span class="text-red-500">*</span>
            </label>
            <input
              id="organization"
              v-model="form.organization"
              type="text"
              required
              class="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all duration-300 outline-none"
              placeholder="Your organization name"
            />
          </div>

          <!-- Type of organization -->
          <div class="mt-6">
            <label for="sector" class="block text-sm font-medium text-gray-700 mb-2">
              Type of organization <span class="text-red-500">*</span>
            </label>
            <select
              id="sector"
              v-model="form.sector"
              required
              class="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all duration-300 outline-none"
            >
              <option value="">Select your sector</option>
              <option value="gouvernement">Government / Public agency</option>
              <option value="ong">NGO / Association</option>
              <option value="financier">Financial services</option>
              <option value="autre">Other</option>
            </select>
          </div>

          <!-- Consultation subject -->
          <div class="mt-6">
            <label for="consultationSubject" class="block text-sm font-medium text-gray-700 mb-2">
              Consultation subject <span class="text-red-500">*</span>
            </label>
            <select
              id="consultationSubject"
              v-model="form.consultationSubject"
              required
              class="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all duration-300 outline-none"
            >
              <option value="">Select a subject</option>
              <option value="audit">Internal audit & financial review</option>
              <option value="conformite">Compliance monitoring</option>
              <option value="preparation">Audit preparation</option>
              <option value="risques">Risk management & advisory</option>
              <option value="general">General consultation</option>
            </select>
          </div>

          <!-- Message -->
          <div class="mt-6">
            <label for="message" class="block text-sm font-medium text-gray-700 mb-2">
              Message <span class="text-red-500">*</span>
            </label>
            <textarea
              id="message"
              v-model="form.message"
              required
              rows="5"
              class="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all duration-300 outline-none resize-none"
              placeholder="Describe your project, challenges, and expectations..."
            ></textarea>
          </div>

          <!-- Date preferences -->
          <div class="mt-6">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Date preferences
            </label>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="preferredDate" class="text-xs text-gray-500">Preferred date</label>
                <input
                  id="preferredDate"
                  v-model="form.preferredDate"
                  type="date"
                  class="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all duration-300 outline-none"
                />
              </div>
              <div>
                <label for="preferredTime" class="text-xs text-gray-500">Preferred time</label>
                <select
                  id="preferredTime"
                  v-model="form.preferredTime"
                  class="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all duration-300 outline-none"
                >
                  <option value="">Select</option>
                  <option value="matin">Morning (9am - 12pm)</option>
                  <option value="apres-midi">Afternoon (2pm - 5pm)</option>
                  <option value="soir">Evening (6pm - 8pm)</option>
                  <option value="flexible">Flexible</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Submit button -->
          <div class="mt-8 text-center">
            <button
              type="submit"
              class="px-10 py-4 rounded-full bg-secondary hover:bg-secondary/80 text-white font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              :disabled="isSubmitting"
            >
              <span v-if="!isSubmitting">
                <i class="bx bx-calendar-check mr-2"></i> Request my consultation
              </span>
              <span v-else>
                <i class="bx bx-loader-alt bx-spin mr-2"></i> Sending...
              </span>
            </button>
            <p class="mt-3 text-xs text-gray-500">
              <i class="bx bx-lock-alt mr-1"></i> Your information is confidential.
              <i class="bx bx-time-five ml-2 mr-1"></i> Response within 24h.
            </p>
          </div>
        </form>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  WHY ALIBFA IN A FEW WORDS                                -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-primary/5">
      <div class="container mx-auto max-w-6xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
            The Alibfa difference
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            Why <span class="text-secondary">choose us</span>?
          </h2>
        </div>

        <div class="grid sm:grid-cols-2 gap-6">
          <div
            v-for="(reason, index) in consultReasons"
            :key="index"
            class="flex items-start gap-4 bg-white p-5 rounded-2xl hover:bg-primary/5 transition-all duration-300 hover:-translate-y-0.5 shadow-sm hover:shadow-md"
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
    <!--  TESTIMONIAL                                              -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-4xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium tracking-wider uppercase mb-4">
            They trust us
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            What they say <span class="text-secondary">about us</span>
          </h2>
        </div>

        <div class="bg-linear-to-br from-primary/5 to-tertiary/10 p-8 md:p-12 rounded-3xl border border-primary/10">
          <div class="flex flex-col md:flex-row items-center gap-8">
            <div class="w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center shrink-0 border-2 border-secondary/30">
              <i class="bx bx-buildings text-3xl text-secondary"></i>
            </div>
            <div class="flex-1 text-center md:text-left">
              <div class="flex items-center justify-center md:justify-start gap-1 text-secondary mb-2">
                <i class="bx bxs-star"></i>
                <i class="bx bxs-star"></i>
                <i class="bx bxs-star"></i>
                <i class="bx bxs-star"></i>
                <i class="bx bxs-star"></i>
              </div>
              <p class="text-gray-700 leading-relaxed italic">
                "The consultation with Fanta was a real game-changer for our organization.
                In one hour, she identified improvement areas we hadn't seen.
                A professional and human approach."
              </p>
              <p class="mt-3 font-semibold text-primary">— CFO, International NGO</p>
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
          Ready to <span class="text-tertiary">take off</span>?
        </h2>
        <p class="text-lg text-white/70 max-w-2xl mx-auto mb-8">
          A consultation is the first step toward enhanced compliance
          and optimized performance. Contact us now.
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <a
            href="tel:+12404770564"
            class="px-8 py-3 rounded-full bg-secondary hover:bg-secondary/80 text-white font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            <i class="bx bx-phone mr-2"></i> Call now
          </a>
          <a
            href="mailto:fanta@alibfasolutions.com"
            class="px-8 py-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-medium transition-all duration-300 border border-white/20 hover:border-white/40"
          >
            <i class="bx bx-envelope mr-2"></i> Email us
          </a>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup lang="ts">
// ==============================================================
// 1. IMPORT THE HERO IMAGE
// ==============================================================
import heroImage from '@/assets/images/header3.jpg' // ← replace with your path

// ==============================================================
// 2. DATA
// ==============================================================
import { ref } from 'vue'

interface Benefit {
  icon: string
  title: string
  description: string
}

const benefits: Benefit[] = [
  {
    icon: 'bx bx-search-alt',
    title: 'Flash audit',
    description: 'A quick diagnosis of your situation to identify improvement areas.'
  },
  {
    icon: 'bx bx-bullseye',
    title: 'Targeted strategy',
    description: 'Concrete recommendations tailored to your specific challenges.'
  },
  {
    icon: 'bx bx-time-five',
    title: 'Time saving',
    description: 'Immediate expertise to accelerate your projects and avoid mistakes.'
  },
  {
    icon: 'bx bx-shield-quarter',
    title: 'Enhanced compliance',
    description: 'A risk assessment to anticipate and secure your processes.'
  },
  {
    icon: 'bx bx-star',
    title: 'No obligation',
    description: 'An initial meeting to evaluate our ability to support you.'
  },
  {
    icon: 'bx bx-rocket',
    title: 'Sustainable performance',
    description: 'Solutions that deliver long‑term results.'
  }
]

interface Step {
  title: string
  description: string
  duration: string
}

const steps: Step[] = [
  {
    title: 'Contact',
    description: 'Fill out the form or call us. We learn about your needs and context.',
    duration: '~ 5 min'
  },
  {
    title: 'Flash audit (30 min)',
    description: 'A discussion with Fanta Cisse to analyze your situation, identify opportunities, and define next steps.',
    duration: '~ 30 min'
  },
  {
    title: 'Tailored proposal',
    description: 'You receive a detailed proposal with a defined scope, agreed deliverables, and a clear timeline.',
    duration: '~ 48h'
  }
]

const consultReasons: string[] = [
  '10+ years of audit and compliance experience.',
  'Results‑oriented approach, not hourly billing.',
  'Clear deliverables tailored for decision‑makers.',
  'Practical support from start to finish.',
  'Strong knowledge of the public sector and NGOs.',
  'Concrete solutions, not generalities.'
]

// ==============================================================
// 3. FORM
// ==============================================================

interface ConsultationForm {
  name: string
  email: string
  phone: string
  organization: string
  sector: string
  consultationSubject: string
  message: string
  preferredDate: string
  preferredTime: string
}

const form = ref<ConsultationForm>({
  name: '',
  email: '',
  phone: '',
  organization: '',
  sector: '',
  consultationSubject: '',
  message: '',
  preferredDate: '',
  preferredTime: ''
})

const isSubmitting = ref(false)

const submitForm = () => {
  isSubmitting.value = true

  // Simulate sending
  setTimeout(() => {
    console.log('Consultation form submitted:', form.value)
    alert('✅ Your consultation request has been sent successfully! We will get back to you within 24 hours to schedule a meeting.')

    // Reset form
    form.value = {
      name: '',
      email: '',
      phone: '',
      organization: '',
      sector: '',
      consultationSubject: '',
      message: '',
      preferredDate: '',
      preferredTime: ''
    }
    isSubmitting.value = false
  }, 1500)
}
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

.consultation-page section {
  animation: fade-in-up 0.8s ease-out forwards;
}

/* ============================================================
   RESPONSIVE
   ============================================================ */
@media (max-width: 640px) {
  .consultation-page .hero-title {
    font-size: 2rem;
  }
}

/* ============================================================
   SPIN ANIMATION FOR BOXICONS
   ============================================================ */
.bx-spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
