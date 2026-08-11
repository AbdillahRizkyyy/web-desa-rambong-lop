import { createRouter, createWebHistory } from 'vue-router'
import { supabase } from '../lib/supabase'

import HomeView from '../views/HomeView.vue'
import AdminLayout from '../views/admin/AdminLayout.vue'
import LoginView from '../views/admin/LoginView.vue'
import DashboardView from '../views/admin/DashboardView.vue'
import BeritaAdmin from '../views/admin/BeritaAdmin.vue'
import ProfilAdmin from '../views/admin/ProfilAdmin.vue'
import StatistikAdmin from '../views/admin/StatistikAdmin.vue'
import PejabatAdmin from '../views/admin/PejabatAdmin.vue'
import LembagaAdmin from '../views/admin/LembagaAdmin.vue'
import PotensiAdmin from '../views/admin/PotensiAdmin.vue'
import SDGsAdmin from '../views/admin/SDGsAdmin.vue'
import APBDesAdmin from '../views/admin/APBDesAdmin.vue'
import ProgramAdmin from '../views/admin/ProgramAdmin.vue'
import PengaduanAdmin from '../views/admin/PengaduanAdmin.vue'
import GaleriAdmin from '../views/admin/GaleriAdmin.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/admin/login',
      name: 'admin-login',
      component: LoginView
    },
    {
      path: '/admin',
      component: AdminLayout,
      meta: { requiresAuth: true },
      children: [
        { path: '', name: 'admin-dashboard', component: DashboardView },
        { path: 'berita', name: 'admin-berita', component: BeritaAdmin },
        { path: 'profil', name: 'admin-profil', component: ProfilAdmin },
        { path: 'statistik', name: 'admin-statistik', component: StatistikAdmin },
        { path: 'pejabat', name: 'admin-pejabat', component: PejabatAdmin },
        { path: 'lembaga', name: 'admin-lembaga', component: LembagaAdmin },
        { path: 'potensi', name: 'admin-potensi', component: PotensiAdmin },
        { path: 'sdgs', name: 'admin-sdgs', component: SDGsAdmin },
        { path: 'apbdes', name: 'admin-apbdes', component: APBDesAdmin },
        { path: 'program', name: 'admin-program', component: ProgramAdmin },
        { path: 'pengaduan', name: 'admin-pengaduan', component: PengaduanAdmin },
        { path: 'galeri', name: 'admin-galeri', component: GaleriAdmin },
      ]
    }
  ]
})

router.beforeEach(async (to, _from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  if (requiresAuth) {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      next({ name: 'admin-login' })
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router
