import { createRouter, createWebHistory } from 'vue-router'
import MenuView from '../views/MenuView.vue'
import {isAuth} from '../services/generalService.js'

const routes = [
  {
    path:'/login',
    name: 'login',
    component: () => import('../views/LoginView.vue')
  },
  {
    path: '/',
    name: 'menu',
    component: MenuView,
    redirect:'/home',
    meta: {requiresAuth:true},
    children:[
      {
        path: '/home',
        name: 'home',
        component: () => import('../views/HomeView.vue'),
        meta: {requresAuth:true}
      },
      {
        path: '/users',
        name: 'users',
        component: () => import('../views/UserView.vue'),
        meta: {requiresAuth:true, requiredLevel:2}
      },
      {
        path: '/publications',
        name: 'publications',
        component: () => import('../views/PublicationView.vue'),
        meta: {requiresAuth:true, requiredLevel:2}
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not found',
    component: () => import('../views/NotFoundView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

router.beforeEach((to, _, next) => {
  const token = localStorage.getItem('token')

  if (to.path=='/login' && token != null){
    return next('/home')
  }

  if (to.meta?.requiresAuth){
    if (token==null) {
      return next('/login')
    }
  }

  if (to.meta?.requiredLevel){
    if (!isAuth(localStorage.getItem('role')??'', to.meta.requiredLevel)){
      return next('/home')
    }
  }

  next()
})

export default router
