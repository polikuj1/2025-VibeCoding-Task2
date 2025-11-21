<template>
  <footer class="bg-gray-900 dark:bg-black text-white py-12">
    <div class="container-custom">
      <div class="grid md:grid-cols-3 gap-8 mb-8">
        <!-- Brand & Description -->
        <div class="md:col-span-2">
          <h3 class="text-2xl font-bold text-white mb-4">{{ userProfile.name }}</h3>
          <p class="text-gray-300 mb-6 max-w-md">
            {{ userProfile.shortBio }}
          </p>
          <p class="text-gray-400 text-sm">
            <FontAwesomeIcon icon="envelope" class="mr-2" />
            {{ userProfile.email }}
          </p>
          <p class="text-gray-400 text-sm mt-2">
            📍 {{ userProfile.location }}
          </p>
        </div>

        <!-- Social Links -->
        <div>
          <h4 class="text-lg font-semibold text-white mb-4">聯絡方式</h4>
          <div class="flex space-x-4">
            <a 
              :href="userProfile.socialLinks.github" 
              target="_blank" 
              rel="noopener"
              class="w-12 h-12 bg-gray-800 hover:bg-primary-600 text-gray-300 hover:text-white rounded-lg flex items-center justify-center transition-colors duration-300"
              title="GitHub"
            >
              <FontAwesomeIcon icon="['fab', 'github']" class="text-xl" />
            </a>
            
            <a 
              :href="userProfile.socialLinks.linkedin" 
              target="_blank" 
              rel="noopener"
              class="w-12 h-12 bg-gray-800 hover:bg-blue-600 text-gray-300 hover:text-white rounded-lg flex items-center justify-center transition-colors duration-300"
              title="LinkedIn"
            >
              <FontAwesomeIcon icon="['fab', 'linkedin']" class="text-xl" />
            </a>
            
            <a 
              v-if="userProfile.socialLinks.twitter"
              :href="userProfile.socialLinks.twitter" 
              target="_blank" 
              rel="noopener"
              class="w-12 h-12 bg-gray-800 hover:bg-blue-400 text-gray-300 hover:text-white rounded-lg flex items-center justify-center transition-colors duration-300"
              title="Twitter"
            >
              <FontAwesomeIcon icon="['fab', 'twitter']" class="text-xl" />
            </a>
            
            <a 
              :href="`mailto:${userProfile.email}`"
              class="w-12 h-12 bg-gray-800 hover:bg-secondary-500 text-gray-300 hover:text-white rounded-lg flex items-center justify-center transition-colors duration-300"
              title="Email"
            >
              <FontAwesomeIcon icon="envelope" class="text-xl" />
            </a>
          </div>
        </div>
      </div>

      <!-- Quick Navigation -->
      <div class="border-t border-gray-700 pt-8 mb-8">
        <div class="flex flex-wrap justify-center md:justify-start space-x-8">
          <RouterLink 
            to="/" 
            class="text-gray-300 hover:text-primary-400 transition-colors duration-200 mb-2"
          >
            首頁
          </RouterLink>
          <RouterLink 
            to="/projects" 
            class="text-gray-300 hover:text-primary-400 transition-colors duration-200 mb-2"
          >
            作品集
          </RouterLink>
          <RouterLink 
            to="/blog" 
            class="text-gray-300 hover:text-primary-400 transition-colors duration-200 mb-2"
          >
            技術文章
          </RouterLink>
          <RouterLink 
            to="/contact" 
            class="text-gray-300 hover:text-primary-400 transition-colors duration-200 mb-2"
          >
            聯絡我
          </RouterLink>
        </div>
      </div>

      <!-- Copyright -->
      <div class="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p class="text-gray-400 text-sm mb-4 md:mb-0">
          © {{ currentYear }} {{ userProfile.name }}. All rights reserved.
        </p>
        
        <div class="flex items-center space-x-4 text-gray-400 text-sm">
          <span>Built with</span>
          <div class="flex items-center space-x-2">
            <span class="text-green-400">Vue 3</span>
            <span>+</span>
            <span class="text-blue-400">TypeScript</span>
            <span>+</span>
            <span class="text-cyan-400">Tailwind CSS</span>
          </div>
          <span>❤️</span>
        </div>
      </div>

      <!-- Back to top button -->
      <button
        @click="scrollToTop"
        class="fixed bottom-8 right-8 w-12 h-12 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-40 opacity-90 hover:opacity-100"
        title="回到頂部"
        v-show="showBackToTop"
      >
        <FontAwesomeIcon icon="arrow-up" />
      </button>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { userProfile } from '@/data/mockData'

const showBackToTop = ref(false)

// Current year for copyright
const currentYear = computed(() => new Date().getFullYear())

// Scroll to top functionality
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

// Show/hide back to top button based on scroll position
const handleScroll = () => {
  showBackToTop.value = window.scrollY > 300
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>