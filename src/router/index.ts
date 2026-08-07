import { createRouter as _createRouter, createWebHashHistory } from 'vue-router'

// route-level code splitting
const LandingView = () => import('../views/Landing.vue')
const GameView = () => import('../views/GameProjects.vue')
const OtherView = () => import('../views/OtherProjects.vue')
const ProjectDetailView = () => import('../views/ProjectDetail.vue')
const ContactView = () => import('../views/Contact.vue')
const PrivacyPolicyView = () => import('../views/PrivacyPolicy.vue')
const E404View = () => import('../views/404.vue')

export function createRouter(){
  return _createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
    routes: [
      {
        path: '/',
        name: 'Root',
        component: LandingView
      },
      {
        path: '/game-projects',
        name: 'Game Projects',
        component: GameView
      },
      {
        path: '/game-projects/:projectId',
        name: 'Game Project Detail',
        component: ProjectDetailView
      },
      {
        path: '/other-projects',
        name: 'Other Projects',
        component: OtherView
      },
      {
        path: '/other-projects/:projectId',
        name: 'Other Project Detail',
        component: ProjectDetailView
      },
      {
        path: '/contact',
        name: 'Contact',
        component: ContactView
      },
      {
        path: '/privacy-policy',
        name: 'Privacy Policy',
        component: PrivacyPolicyView
      },
      {
        path: '/:projectId',
        name: 'Game Project Detail (Root)',
        component: ProjectDetailView
      },
      {
        path: '/:pathMatch(.*)',
        name: 'NotFound',
        component: E404View
      }
    ]
  })
}
