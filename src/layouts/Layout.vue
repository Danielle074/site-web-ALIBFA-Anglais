<template>
  <div class="flex flex-col min-h-screen bg-white font-poppins">

    <!-- ============================================================ -->
    <!-- HEADER – FIXED to stay on top                                 -->
    <!-- ============================================================ -->
    <header
      class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      :class="scrolled ? 'bg-primary/40 backdrop-blur-md shadow-lg' : 'bg-primary/45 shadow-sm'"
    >
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 md:h-20 lg:h-24">

          <!-- Logo – VERY LARGE! -->
          <router-link to="/" class="flex items-center gap-3 no-underline group shrink-0">
            <img
              :src="logo"
              alt="Alibfa Solutions"
              class="h-40 w-auto md:h-48 lg:h-48 transition-transform duration-300 group-hover:scale-105"
            />
          </router-link>

          <!-- Desktop navigation -->
          <nav class="hidden lg:flex items-center gap-1">
            <router-link
              v-for="item in navItems"
              :key="item.path"
              :to="item.path"
              class="relative px-4 py-2 text-sm font-medium text-white/70 no-underline transition-all duration-300 hover:text-white hover:scale-105"
              active-class="text-white"
            >
              {{ item.label }}
              <span class="absolute left-1/2 -bottom-0.5 w-0 h-0.5 bg-tertiary rounded-full transition-all duration-500 -translate-x-1/2 group-hover:w-4/5"></span>
            </router-link>
          </nav>

          <!-- CTA -->
          <div class="hidden lg:flex items-center gap-4">
            <router-link
              to="/consultation"
              class="px-5 py-2 rounded-full bg-tertiary/30 text-white text-sm font-medium backdrop-blur-sm border border-white/20 hover:bg-tertiary/50 hover:border-white/40 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
            >
              Free Consultation
            </router-link>
          </div>

          <!-- Mobile hamburger -->
          <button
            @click="toggleMenu"
            class="lg:hidden flex flex-col gap-1.5 p-1.5 rounded-lg hover:bg-white/10 transition"
            aria-label="Menu"
          >
            <span
              class="block w-6 h-0.5 bg-white rounded transition-all duration-300"
              :class="{ 'rotate-45 translate-y-2': menuOpen }"
            ></span>
            <span
              class="block w-6 h-0.5 bg-white rounded transition-all duration-300"
              :class="{ 'opacity-0': menuOpen }"
            ></span>
            <span
              class="block w-6 h-0.5 bg-white rounded transition-all duration-300"
              :class="{ '-rotate-45 -translate-y-2': menuOpen }"
            ></span>
          </button>
        </div>
      </div>

      <!-- Mobile menu -->
      <transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-4"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-4"
      >
        <div v-if="menuOpen" class="lg:hidden bg-primary/98 backdrop-blur-md px-4 pb-6 pt-2 border-t border-white/10">
          <nav class="flex flex-col gap-1">
            <router-link
              v-for="item in navItems"
              :key="item.path"
              :to="item.path"
              class="block px-4 py-2.5 text-sm text-white/70 no-underline rounded-lg transition-all duration-300 hover:bg-white/5 hover:text-white hover:translate-x-1"
              active-class="text-white bg-white/10 font-medium"
              @click="menuOpen = false"
            >
              {{ item.label }}
            </router-link>
            <router-link
              to="/consultation"
              class="block px-4 py-2.5 text-sm text-tertiary/80 no-underline rounded-lg transition-all duration-300 hover:bg-white/5 hover:text-tertiary hover:translate-x-1 font-semibold"
              @click="menuOpen = false"
            >
              <i class="bx bx-chat text-base align-middle mr-1"></i> Free Consultation
            </router-link>
          </nav>
        </div>
      </transition>
    </header>

    <!-- ============================================================ -->
    <!-- MAIN CONTENT – padding-top compensates for fixed header      -->
    <!-- ============================================================ -->
    <main class="">
      <router-view></router-view>
    </main>

    <!-- ============================================================ -->
    <!-- FOOTER                                                       -->
    <!-- ============================================================ -->
    <footer class="bg-primary/95 text-white/90 relative overflow-hidden backdrop-blur-sm">

      <div class="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-tertiary/30 via-secondary/40 to-tertiary/30"></div>

      <div class="absolute -top-20 -right-20 w-72 h-72 bg-tertiary/10 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-20 -left-20 w-72 h-72 bg-secondary/10 rounded-full blur-3xl"></div>

      <div class="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-12 pb-6">

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/5">

          <div>
            <h4 class="text-lg font-semibold mb-4 flex items-center gap-2">
              <span class="w-6 h-0.5 bg-tertiary/60 rounded-full"></span>
              About
            </h4>
            <p class="text-sm text-white/60 leading-relaxed">
              Alibfa Solutions LLC is an audit and compliance consulting firm,
              owned by a minority and a woman.
            </p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 text-xs rounded-full bg-tertiary/10 text-tertiary/80 border border-tertiary/20">
                <i class="bx bx-check-circle mr-1"></i> Minority‑owned
              </span>
              <span class="px-3 py-1 text-xs rounded-full bg-tertiary/10 text-tertiary/80 border border-tertiary/20">
                <i class="bx bx-check-circle mr-1"></i> Woman‑owned
              </span>
            </div>
            <div class="mt-4 flex gap-3">
              <a href="#" class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/5 text-white/40 text-lg no-underline transition-all duration-300 hover:bg-tertiary/20 hover:text-tertiary hover:-translate-y-1 hover:shadow-lg">
                <i class="bx bxl-linkedin"></i>
              </a>
              <a href="#" class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/5 text-white/40 text-lg no-underline transition-all duration-300 hover:bg-tertiary/20 hover:text-tertiary hover:-translate-y-1 hover:shadow-lg">
                <i class="bx bxl-twitter"></i>
              </a>
              <a href="#" class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/5 text-white/40 text-lg no-underline transition-all duration-300 hover:bg-tertiary/20 hover:text-tertiary hover:-translate-y-1 hover:shadow-lg">
                <i class="bx bxl-facebook"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 class="text-lg font-semibold mb-4 flex items-center gap-2">
              <span class="w-6 h-0.5 bg-tertiary/60 rounded-full"></span>
              Our Services
            </h4>
            <ul class="space-y-2.5 text-sm">
              <li>
                <router-link to="/services#audit" class="text-white/50 no-underline transition-all duration-300 hover:text-white hover:translate-x-1 inline-block">
                  <i class="bx bx-chevron-right align-middle text-tertiary/50 mr-1"></i>
                  Internal Audit &amp; Financial Review
                </router-link>
              </li>
              <li>
                <router-link to="/services#conformite" class="text-white/50 no-underline transition-all duration-300 hover:text-white hover:translate-x-1 inline-block">
                  <i class="bx bx-chevron-right align-middle text-tertiary/50 mr-1"></i>
                  Compliance Monitoring
                </router-link>
              </li>
              <li>
                <router-link to="/services#preparation" class="text-white/50 no-underline transition-all duration-300 hover:text-white hover:translate-x-1 inline-block">
                  <i class="bx bx-chevron-right align-middle text-tertiary/50 mr-1"></i>
                  Audit Preparation
                </router-link>
              </li>
              <li>
                <router-link to="/services#risques" class="text-white/50 no-underline transition-all duration-300 hover:text-white hover:translate-x-1 inline-block">
                  <i class="bx bx-chevron-right align-middle text-tertiary/50 mr-1"></i>
                  Risk Management &amp; Advisory
                </router-link>
              </li>
            </ul>
          </div>

          <div>
            <h4 class="text-lg font-semibold mb-4 flex items-center gap-2">
              <span class="w-6 h-0.5 bg-tertiary/60 rounded-full"></span>
              Contact
            </h4>
            <ul class="space-y-3 text-sm">
              <li class="flex items-start gap-3 text-white/60">
                <i class="bx bx-map text-tertiary/70 text-lg mt-0.5"></i>
                <span>Burtonsville, Maryland, USA</span>
              </li>
              <li class="flex items-start gap-3">
                <i class="bx bx-phone text-tertiary/70 text-lg mt-0.5"></i>
                <a href="tel:+12404770564" class="text-white/60 hover:text-white transition-all duration-300 hover:translate-x-0.5 inline-block">240-477-0564</a>
              </li>
              <li class="flex items-start gap-3">
                <i class="bx bx-envelope text-tertiary/70 text-lg mt-0.5"></i>
                <a href="mailto:fanta@alibfasolutions.com" class="text-white/60 hover:text-white transition-all duration-300 hover:translate-x-0.5 inline-block break-all">fanta@alibfasolutions.com</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 class="text-lg font-semibold mb-4 flex items-center gap-2">
              <span class="w-6 h-0.5 bg-tertiary/60 rounded-full"></span>
              Links
            </h4>
            <ul class="space-y-2.5 text-sm">
              <li v-for="item in navItems" :key="item.path">
                <router-link :to="item.path" class="text-white/50 no-underline transition-all duration-300 hover:text-white hover:translate-x-1 inline-block">
                  <i class="bx bx-chevron-right align-middle text-tertiary/50 mr-1"></i>
                  {{ item.label }}
                </router-link>
              </li>
            </ul>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 text-xs text-white/30">
          <p>
            &copy; {{ new Date().getFullYear() }} Alibfa Solutions LLC. All rights reserved.
            <span class="inline-block sm:inline">
              <router-link to="/mentions-legales" class="hover:text-white/60 transition-all duration-300 mx-1">Legal Notice</router-link>
              <span class="hidden sm:inline">·</span>
              <router-link to="/politique-confidentialite" class="hover:text-white/60 transition-all duration-300 mx-1">Privacy Policy</router-link>
            </span>
          </p>
          <div class="flex items-center gap-3 tracking-wide">
            <span class="px-3 py-1 bg-white/5 rounded-full border border-white/5 text-white/40">
              <i class="bx bx-barcode mr-1"></i> UEI : E36TBCQKQ4J6
            </span>
            <span class="px-3 py-1 bg-white/5 rounded-full border border-white/5 text-white/40">
              <i class="bx bx-barcode mr-1"></i> CAGE : 18YF4
            </span>
          </div>
        </div>
      </div>
    </footer>

  </div>
</template>

<script lang="ts">
import logo from '@/assets/images/logoalibfa.png'

export default {
  name: 'DefaultLayout',
  data() {
    return {
      menuOpen: false,
      scrolled: false,
      navItems: [
        { path: '/', label: 'Home' },
        { path: '/apropos', label: 'About' },
        { path: '/services', label: 'Services' },
        { path: '/secteurs', label: 'Industries' },
        { path: '/pourquoi-nous', label: 'Why Us?' },
        { path: '/contact', label: 'Contact' },
      ],
      logo,
    };
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll);
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll);
  },
  methods: {
    toggleMenu() {
      this.menuOpen = !this.menuOpen;
      document.body.style.overflow = this.menuOpen ? 'hidden' : '';
    },
    handleScroll() {
      this.scrolled = window.scrollY > 10;
    },
  },
};
</script>
