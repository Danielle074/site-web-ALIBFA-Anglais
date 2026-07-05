<template>
  <div class="contact-page">

    <!-- ========================================================= -->
    <!--  HERO – WITH IMPORTED PHOTO                               -->
    <!-- ========================================================= -->
    <section
      class="relative text-white px-4 overflow-hidden min-h-[70vh] md:min-h-[80vh] flex items-center bg-primary/10"
    >
      <div class="absolute inset-0 w-full h-full">
        <img
          :src="heroImage"
          alt="Alibfa Solutions - Contact"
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
            Contact Us
          </span>
          <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight drop-shadow-lg">
            Let's talk about <br class="hidden sm:block" />
            <span class="text-tertiary">your project</span>
          </h1>
          <p class="mt-6 text-lg md:text-xl text-white/95 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
            We are here to listen to your specific needs and guide you toward
            compliance and performance.
          </p>
          <div class="mt-8 flex flex-wrap justify-center gap-3">
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> Fast response
            </span>
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> Recognized expertise
            </span>
            <span class="px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-sm drop-shadow-md">
              <i class="bx bx-check-circle mr-1 text-secondary"></i> Tailored support
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  CONTACT INFORMATION – MAIN CARD                         -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-6xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Our contact details
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            Let's get <span class="text-secondary">in touch</span>
          </h2>
          <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            A question? A project? Don't hesitate to contact us.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <!-- Phone -->
          <div class="bg-primary/5 p-8 rounded-2xl text-center hover:bg-primary/10 transition-all duration-300 hover:-translate-y-1 group border border-primary/10">
            <div class="w-16 h-16 mx-auto rounded-full bg-secondary/20 flex items-center justify-center group-hover:bg-secondary/40 transition-all duration-300">
              <i class="bx bx-phone text-3xl text-secondary"></i>
            </div>
            <h3 class="text-lg font-bold text-primary mt-4">Phone</h3>
            <a href="tel:+12404770564" class="text-gray-600 hover:text-secondary transition-colors text-lg font-medium">
              240-477-0564
            </a>
          </div>

          <!-- Email -->
          <div class="bg-primary/5 p-8 rounded-2xl text-center hover:bg-primary/10 transition-all duration-300 hover:-translate-y-1 group border border-primary/10">
            <div class="w-16 h-16 mx-auto rounded-full bg-secondary/20 flex items-center justify-center group-hover:bg-secondary/40 transition-all duration-300">
              <i class="bx bx-envelope text-3xl text-secondary"></i>
            </div>
            <h3 class="text-lg font-bold text-primary mt-4">Email</h3>
            <a href="mailto:fanta@alibfasolutions.com" class="text-gray-600 hover:text-secondary transition-colors text-lg font-medium break-all">
              fanta@alibfasolutions.com
            </a>
          </div>

          <!-- Location -->
          <div class="bg-primary/5 p-8 rounded-2xl text-center hover:bg-primary/10 transition-all duration-300 hover:-translate-y-1 group border border-primary/10">
            <div class="w-16 h-16 mx-auto rounded-full bg-secondary/20 flex items-center justify-center group-hover:bg-secondary/40 transition-all duration-300">
              <i class="bx bx-map text-3xl text-secondary"></i>
            </div>
            <h3 class="text-lg font-bold text-primary mt-4">Location</h3>
            <p class="text-gray-600 text-lg font-medium">
              Burtonsville, Maryland, USA
            </p>
          </div>
        </div>

        <!-- Badges -->
        <div class="mt-8 flex flex-wrap justify-center gap-3">
          <span class="px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-sm text-gray-700">
            <i class="bx bx-barcode mr-1 text-secondary"></i> UEI : E36TBCQKQ4J6
          </span>
          <span class="px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-sm text-gray-700">
            <i class="bx bx-barcode mr-1 text-secondary"></i> CAGE : 18YF4
          </span>
          <span class="px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-sm text-gray-700">
            <i class="bx bx-check-circle mr-1 text-secondary"></i> Minority &amp; Woman‑owned
          </span>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  CONTACT – FANTA CISSE                                    -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-senary">
      <div class="container mx-auto max-w-4xl">
        <div class="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
          <div class="flex flex-col md:flex-row items-center gap-8">
            <!-- Avatar -->
            <div class="w-32 h-32 md:w-40 md:h-40 rounded-full bg-linear-to-br from-secondary/30 to-secondary/10 flex items-center justify-center border-4 border-secondary/30 shrink-0">
              <span class="text-5xl font-bold text-primary">FC</span>
            </div>
            <!-- Info -->
            <div class="flex-1 text-center md:text-left">
              <h3 class="text-2xl md:text-3xl font-bold text-primary">Fanta Cisse</h3>
              <p class="text-secondary font-medium">Managing Consultant</p>
              <p class="text-gray-600 mt-2 leading-relaxed">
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
    <!--  CONTACT FORM                                             -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-4xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium tracking-wider uppercase mb-4">
            Write to us
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            Send us a <span class="text-secondary">message</span>
          </h2>
          <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            We will get back to you as soon as possible.
          </p>
        </div>

        <form @submit.prevent="submitForm" class="bg-senary p-8 md:p-12 rounded-3xl border border-primary/10">
          <div class="grid md:grid-cols-2 gap-6">
            <!-- Full Name -->
            <div>
              <label for="name" class="block text-sm font-medium text-gray-700 mb-2">
                Full name <span class="text-red-500">*</span>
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
              Phone
            </label>
            <input
              id="phone"
              v-model="form.phone"
              type="tel"
              class="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all duration-300 outline-none"
              placeholder="+1 240-477-0564"
            />
          </div>

          <!-- Subject -->
          <div class="mt-6">
            <label for="subject" class="block text-sm font-medium text-gray-700 mb-2">
              Subject <span class="text-red-500">*</span>
            </label>
            <select
              id="subject"
              v-model="form.subject"
              required
              class="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all duration-300 outline-none"
            >
              <option value="">Select a subject</option>
              <option value="consultation">Consultation request</option>
              <option value="audit">Audit service</option>
              <option value="conformite">Compliance monitoring</option>
              <option value="risques">Risk management</option>
              <option value="autre">Other</option>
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
              placeholder="Describe your project or request..."
            ></textarea>
          </div>

          <!-- Submit button -->
          <div class="mt-8 text-center">
            <button
              type="submit"
              class="px-10 py-4 rounded-full bg-secondary hover:bg-secondary/80 text-white font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              :disabled="isSubmitting"
            >
              <span v-if="!isSubmitting">
                <i class="bx bx-send mr-2"></i> Send message
              </span>
              <span v-else>
                <i class="bx bx-loader-alt bx-spin mr-2"></i> Sending...
              </span>
            </button>
            <p class="mt-3 text-xs text-gray-500">
              <i class="bx bx-lock-alt mr-1"></i> Your information is confidential.
            </p>
          </div>
        </form>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  LOCATION – MAP                                           -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-senary">
      <div class="container mx-auto max-w-6xl">
        <div class="text-center mb-12">
          <span class="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Where to find us
          </span>
          <h2 class="text-3xl md:text-5xl font-bold text-primary">
            Our <span class="text-secondary">location</span>
          </h2>
          <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Based in Burtonsville, Maryland, we work remotely and on‑site.
          </p>
        </div>

        <!-- Embedded Google Maps -->
        <div class="rounded-3xl overflow-hidden shadow-xl border border-gray-200">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3097.0!2d-76.9324!3d39.1109!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b7d5e8c5a5d5e5%3A0x5b5c5d5e5f5g5h5!2sBurtonsville%2C%20Maryland!5e0!3m2!1sfr!2sus!4v1700000000000!5m2!1sfr!2sus"
            width="100%"
            height="400"
            style="border:0;"
            allowfullscreen
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            class="w-full"
            title="Alibfa Solutions map"
          ></iframe>
        </div>

        <div class="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center max-w-3xl mx-auto">
          <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <i class="bx bx-map text-secondary text-2xl"></i>
            <p class="text-sm text-gray-600 mt-1">Burtonsville, Maryland</p>
          </div>
          <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <i class="bx bx-laptop text-secondary text-2xl"></i>
            <p class="text-sm text-gray-600 mt-1">Remote services</p>
          </div>
          <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <i class="bx bx-building text-secondary text-2xl"></i>
            <p class="text-sm text-gray-600 mt-1">On‑site available</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!--  HOURS & AVAILABILITY                                     -->
    <!-- ========================================================= -->
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-4xl">
        <div class="grid md:grid-cols-2 gap-8">
          <div class="text-center md:text-left">
            <span class="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium tracking-wider uppercase mb-4">
              Availability
            </span>
            <h3 class="text-2xl font-bold text-primary">Our hours</h3>
            <ul class="mt-4 space-y-2 text-gray-600">
              <li class="flex justify-between border-b border-gray-100 pb-2">
                <span>Monday - Friday</span>
                <span class="font-medium text-primary">9:00am - 6:00pm EST</span>
              </li>
              <li class="flex justify-between border-b border-gray-100 pb-2">
                <span>Saturday</span>
                <span class="font-medium text-gray-400">Closed</span>
              </li>
              <li class="flex justify-between">
                <span>Sunday</span>
                <span class="font-medium text-gray-400">Closed</span>
              </li>
            </ul>
            <p class="mt-4 text-sm text-gray-500">
              <i class="bx bx-time-five text-secondary mr-1"></i>
              We adapt to your schedule.
            </p>
          </div>
          <div class="bg-senary p-8 rounded-2xl border border-primary/10 text-center">
            <i class="bx bx-phone-call text-4xl text-secondary"></i>
            <h3 class="text-xl font-bold text-primary mt-3">Emergency?</h3>
            <p class="text-gray-600 mt-2">
              For urgent requests, contact us directly by phone.
            </p>
            <a
              href="tel:+12404770564"
              class="inline-block mt-4 px-6 py-3 rounded-full bg-secondary text-white font-medium hover:bg-secondary/80 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <i class="bx bx-phone mr-2"></i> Call now
            </a>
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
          Ready to <span class="text-tertiary">move forward</span>?
        </h2>
        <p class="text-lg text-white/70 max-w-2xl mx-auto mb-8">
          Contact us today to discuss your needs and discover how Alibfa Solutions
          can help you achieve compliance and performance.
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
import heroImage from '@/assets/images/contrat.jpg' // ← replace with your path

// ==============================================================
// 2. FORM DATA
// ==============================================================
import { ref } from 'vue'

interface ContactForm {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

const form = ref<ContactForm>({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)

// ==============================================================
// 3. SUBMIT LOGIC
// ==============================================================
const submitForm = () => {
  isSubmitting.value = true

  // Simulate sending
  setTimeout(() => {
    console.log('Form submitted:', form.value)
    alert('✅ Your message has been sent successfully! We will get back to you as soon as possible.')

    // Reset form
    form.value = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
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

.contact-page section {
  animation: fade-in-up 0.8s ease-out forwards;
}

/* ============================================================
   RESPONSIVE
   ============================================================ */
@media (max-width: 640px) {
  .contact-page .hero-title {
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
