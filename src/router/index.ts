import { createRouter, createWebHashHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import EscapeRoomView from '../views/EscapeRoomView.vue'
import PatronoARView from '../views/PatronoARView.vue'
import MotionGamingView from '../views/MotionGamingView.vue'
import DigitalWallView from '../views/DigitalWallView.vue'
import MicroAventuraView from '../views/MicroAventuraView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/escape-room',
      name: 'escape-room',
      component: EscapeRoomView,
    },
    {
      path: '/patrono-ar',
      name: 'patrono-ar',
      component: PatronoARView,
    },
    {
      path: '/motion-gaming',
      name: 'motion-gaming',
      component: MotionGamingView,
    },
    {
      path: '/digital-wall',
      name: 'digital-wall',
      component: DigitalWallView,
    },
    {
      path: '/micro-aventura',
      name: 'micro-aventura',
      component: MicroAventuraView
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],

  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
