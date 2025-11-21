<template>
  <div id="app" :class="{ 'dark': darkMode }">
    <Header />
    <main>
      <RouterView />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { RouterView } from 'vue-router'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'

const darkMode = ref(false)

// Dark mode toggle functionality
const toggleDarkMode = () => {
  darkMode.value = !darkMode.value
  localStorage.setItem('darkMode', darkMode.value.toString())
}

// Initialize dark mode from localStorage or system preference
onMounted(() => {
  const savedDarkMode = localStorage.getItem('darkMode')
  if (savedDarkMode !== null) {
    darkMode.value = savedDarkMode === 'true'
  } else {
    // Check system preference
    darkMode.value = window.matchMedia('(prefers-color-scheme: dark)').matches
  }
})

// Provide dark mode state to child components
import { provide } from 'vue'
provide('darkMode', darkMode)
provide('toggleDarkMode', toggleDarkMode)
</script>

<style>
/* Global styles are handled in main.ts via Tailwind CSS */
</style>