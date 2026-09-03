import { createRouter, createWebHistory } from 'vue-router'

import Layout from '@/layouts/Layout.vue'
import Home from '@/views/Home.vue'
import Apropos from '@/views/Apropos.vue'
import Services from '@/views/Services.vue'
import secteurs from '@/views/Secteurs.vue'
import PourquoiNous from '@/views/PourquoiNous.vue'
import Contact from '@/views/Contact.vue'
import Consultation from '@/views/Consultation.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component:Layout,
      children: [
        {
          path: '',
          name: 'home',
          component: Home,
        },
        {
          path: 'apropos',
          name: 'apropos',
          component: Apropos,
        },
        {
          path: 'services',
          name: 'services',
          component: Services,
        },
        {
          path: 'secteurs',
          name: 'secteurs',
          component: secteurs,
        },
        {
          path: 'pourquoi-nous',
          name: 'pourquoi-nous',
          component: PourquoiNous,
        },
        {
          path: 'contact',
          name: 'contact',
          component: Contact,
        },
        {
          path: 'consultation',
          name: 'consultation',
          component: Consultation,
        }
      ],
    },
  ],
})

// URL canonique du site : le www est l'hote canonique (l'apex 301 vers www).
// On maintient une balise <link rel="canonical"> a jour a chaque navigation
// pour que les moteurs indexent l'URL www et ignorent tout acces apex+chemin.
const CANONICAL_ORIGIN = 'https://www.alibfasolutions.com'

router.afterEach((to) => {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', CANONICAL_ORIGIN + to.path)
})

export default router
