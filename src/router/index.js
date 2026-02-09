import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      requireAuth : false
    }
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/LoginView.vue')
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue'),
    meta: {
      requireAuth : false
    }
  },
  {
    path: '/pacientes',
    name: 'pacientes',
    component: () => import('../views/PacientesView.vue'),
    meta: {
      requireAuth : true
    }
  },
  {
    path: '/medicos',
    name: 'medicos',
    component: () => import('../views/ReporteMedicosView.vue'),
    meta: {
      requireAuth : false
    }
  }
]


const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const requireAuth = to.meta.requireAuth;
  const estaAuth = localStorage.getItem("estaAutenticado");
  if(requireAuth && !estaAuth){
    next({name: "login"});
  }else{
    next();
  }
})

export default router
