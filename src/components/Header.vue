<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-white/90 via-primary-50/80 to-secondary-50/80 dark:from-gray-900/90 dark:via-gray-800/80 dark:to-gray-900/90 backdrop-blur-md border-b-2 border-primary-200/30 dark:border-primary-700/30 shadow-lg transition-all duration-300">
    <nav class="container-custom py-4">
      <div class="flex items-center justify-between">
        <!-- Logo -->
        <RouterLink to="/" class="text-2xl font-black text-gradient-pop hover:scale-105 transition-all duration-300 drop-shadow-lg">
          {{ userProfile.name }}
        </RouterLink>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-6">
          <RouterLink
            v-for="link in navLinks"
            :key="link.name"
            :to="link.path"
            class="relative px-4 py-2 text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400 font-bold transition-all duration-300 hover:scale-105"
            :class="{ 
              'text-gradient-pop': isActiveRoute(link.path),
              'after:absolute after:bottom-0 after:left-0 after:w-full after:h-1 after:bg-gradient-to-r after:from-primary-500 after:to-secondary-500 after:rounded-full': isActiveRoute(link.path)
            }"
          >
            {{ link.name }}
          </RouterLink>
          
          <!-- Dark Mode Toggle -->
          <button
            @click="toggleDarkMode"
            class="p-3 rounded-full bg-gradient-to-r from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900 text-gray-700 dark:text-gray-200 hover:scale-110 transition-all duration-300 shadow-lg border-2 border-primary-200/30 dark:border-primary-700/30"
            :title="darkMode ? '切換到淺色模式' : '切換到深色模式'"
          >
            <FontAwesomeIcon :icon="darkMode ? 'sun' : 'moon'" class="w-5 h-5" />
          </button>
        </div>

        <!-- Mobile Menu Button -->
        <div class="md:hidden flex items-center space-x-3">
          <!-- Dark Mode Toggle for Mobile -->
          <button
            @click="toggleDarkMode"
            class="p-3 rounded-full bg-gradient-to-r from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900 text-gray-700 dark:text-gray-200 hover:scale-110 transition-all duration-300 shadow-lg border-2 border-primary-200/30 dark:border-primary-700/30"
          >
            <FontAwesomeIcon :icon="darkMode ? 'sun' : 'moon'" class="w-4 h-4" />
          </button>
          
          <!-- Hamburger Menu -->
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="p-3 rounded-full bg-gradient-to-r from-secondary-100 to-primary-100 dark:from-secondary-900 dark:to-primary-900 text-gray-700 dark:text-gray-200 hover:scale-110 transition-all duration-300 shadow-lg border-2 border-primary-200/30 dark:border-primary-700/30"
          >
            <div class="w-5 h-5 relative">
              <span
                class="absolute top-1 left-0 w-full h-0.5 bg-current transition-transform duration-300 rounded-full"
                :class="{ 'transform rotate-45 translate-y-2': mobileMenuOpen }"
              ></span>
              <span
                class="absolute top-2.5 left-0 w-full h-0.5 bg-current transition-opacity duration-300 rounded-full"
                :class="{ 'opacity-0': mobileMenuOpen }"
              ></span>
              <span
                class="absolute top-4 left-0 w-full h-0.5 bg-current transition-transform duration-300 rounded-full"
                :class="{ 'transform -rotate-45 -translate-y-2': mobileMenuOpen }"
              ></span>
            </div>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation Menu -->
      <div
        class="md:hidden overflow-hidden transition-all duration-300"
        :class="{ 'max-h-80 mt-6': mobileMenuOpen, 'max-h-0': !mobileMenuOpen }"
      >
        <div class="py-6 space-y-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl border-2 border-primary-200/30 dark:border-primary-700/30 shadow-xl">
          <RouterLink
            v-for="link in navLinks"
            :key="link.name"
            :to="link.path"
            @click="mobileMenuOpen = false"
            class="block px-6 py-3 text-lg font-bold text-gray-700 dark:text-gray-200 hover:text-gradient-pop transition-all duration-300 hover:scale-105 rounded-xl mx-2 hover:bg-gradient-to-r hover:from-primary-50 hover:to-secondary-50 dark:hover:from-primary-900/30 dark:hover:to-secondary-900/30"
            :class="{ 'text-gradient-pop bg-gradient-to-r from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900': isActiveRoute(link.path) }"
          >
            {{ link.name }}
          </RouterLink>
        </div>
      </div>
    </nav>
  </header>

  <!-- Spacer to prevent content from being hidden behind fixed header -->
  <div class="h-20"></div>
</template>

<script setup lang="ts">
import { ref, inject, watch, type Ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { userProfile } from '@/data/mockData'

// Dark mode injection
const darkMode = inject<Ref<boolean>>('darkMode')!
const toggleDarkMode = inject<() => void>('toggleDarkMode')!

const route = useRoute()
const mobileMenuOpen = ref(false)

// Navigation links
const navLinks = [
  { name: '首頁', path: '/' },
  { name: '作品集', path: '/projects' },
  { name: '技術文章', path: '/blog' },
  { name: '聯絡我', path: '/contact' }
]

// Check if route is active
const isActiveRoute = (path: string) => {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(path)
}

// Close mobile menu when route changes
watch(() => route.path, () => {
  mobileMenuOpen.value = false
})
</script>