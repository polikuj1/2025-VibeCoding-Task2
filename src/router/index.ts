import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

// Lazy load components for better performance
const Home = () => import('@/views/Home.vue')
const Projects = () => import('@/views/Projects.vue')
const Blog = () => import('@/views/Blog.vue')
const Contact = () => import('@/views/Contact.vue')

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: '首頁 | 個人作品集',
      description: '前端開發工程師的個人作品集網站，展示專案作品和技術文章'
    }
  },
  {
    path: '/projects',
    name: 'Projects',
    component: Projects,
    meta: {
      title: '作品集 | 個人作品集',
      description: '瀏覽我的所有專案作品，包含網頁應用程式、開源專案等'
    }
  },
  {
    path: '/blog',
    name: 'Blog',
    component: Blog,
    meta: {
      title: '技術文章 | 個人作品集',
      description: '分享前端開發技術文章、學習心得和實戰經驗'
    }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: Contact,
    meta: {
      title: '聯絡我 | 個人作品集',
      description: '聯絡資訊和社群媒體連結'
    }
  },
  {
    // 404 頁面
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    }
    return { top: 0 }
  }
})

// Global navigation guards for SEO
router.beforeEach((to, from, next) => {
  // Set page title
  if (to.meta?.title) {
    document.title = to.meta.title as string
  }
  
  // Set meta description
  if (to.meta?.description) {
    let metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', to.meta.description as string)
    } else {
      metaDescription = document.createElement('meta')
      metaDescription.setAttribute('name', 'description')
      metaDescription.setAttribute('content', to.meta.description as string)
      document.head.appendChild(metaDescription)
    }
  }
  
  next()
})

export default router