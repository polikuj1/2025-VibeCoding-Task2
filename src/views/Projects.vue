<template>
  <div class="projects">
    <!-- Hero Section -->
    <section class="py-20 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800">
      <div class="container-custom">
        <div class="text-center" data-aos="fade-up">
          <h1 class="text-4xl md:text-6xl font-bold text-gray-800 dark:text-white mb-6">
            我的作品集
            <span class="text-primary-600 dark:text-primary-400">.</span>
          </h1>
          <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            瀏覽我所有的專案作品，每個專案都代表著我在前端開發領域的成長歷程
          </p>
        </div>
      </div>
    </section>

    <!-- Projects Grid -->
    <section class="py-20 bg-white dark:bg-gray-900">
      <div class="container-custom">
        <!-- Filter Buttons -->
        <div class="flex flex-wrap justify-center gap-4 mb-12" data-aos="fade-up">
          <button
            @click="selectedFilter = 'all'"
            :class="[
              'px-6 py-2 rounded-full font-medium transition-colors duration-200',
              selectedFilter === 'all' 
                ? 'bg-primary-600 text-white' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            ]"
          >
            全部
          </button>
          <button
            v-for="tag in uniqueTags"
            :key="tag"
            @click="selectedFilter = tag"
            :class="[
              'px-6 py-2 rounded-full font-medium transition-colors duration-200',
              selectedFilter === tag 
                ? 'bg-primary-600 text-white' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            ]"
          >
            {{ tag }}
          </button>
        </div>

        <!-- Projects Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="(project, index) in filteredProjects" 
            :key="project.id"
            class="group card card-hover"
            :data-aos="'fade-up'"
            :data-aos-delay="index * 100"
          >
            <div class="relative overflow-hidden rounded-lg mb-6">
              <img 
                :src="project.coverImage" 
                :alt="project.title + '的截圖'"
                class="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div class="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div class="flex space-x-4">
                  <a 
                    v-if="project.demoUrl"
                    :href="project.demoUrl" 
                    target="_blank" 
                    rel="noopener"
                    class="px-4 py-2 bg-white text-gray-800 rounded-lg hover:bg-gray-100 transition-colors flex items-center"
                  >
                    <FontAwesomeIcon icon="external-link-alt" class="mr-2" />
                    Demo
                  </a>
                  <a 
                    v-if="project.repoUrl"
                    :href="project.repoUrl" 
                    target="_blank" 
                    rel="noopener"
                    class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center"
                  >
                    <FontAwesomeIcon icon="['fab', 'github']" class="mr-2" />
                    Code
                  </a>
                </div>
              </div>
              
              <!-- Featured Badge -->
              <div 
                v-if="project.featured"
                class="absolute top-4 left-4 bg-secondary-300 text-secondary-800 px-3 py-1 rounded-full text-sm font-medium"
              >
                精選
              </div>
            </div>
            
            <div class="p-6">
              <h3 class="text-xl font-bold text-gray-800 dark:text-white mb-3">
                {{ project.title }}
              </h3>
              
              <p class="text-gray-600 dark:text-gray-300 mb-4">
                {{ project.description }}
              </p>
              
              <div class="flex flex-wrap gap-2 mb-4">
                <span 
                  v-for="tag in project.tags" 
                  :key="tag"
                  class="px-3 py-1 text-xs bg-secondary-100 dark:bg-secondary-900 text-secondary-800 dark:text-secondary-200 rounded-full"
                >
                  {{ tag }}
                </span>
              </div>
              
              <div class="text-sm text-gray-500 dark:text-gray-400">
                {{ project.year }}年
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div 
          v-if="filteredProjects.length === 0"
          class="text-center py-20"
          data-aos="fade-up"
        >
          <div class="text-gray-400 dark:text-gray-600 mb-4">
            <FontAwesomeIcon icon="code" class="text-6xl" />
          </div>
          <h3 class="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
            沒有找到相關專案
          </h3>
          <p class="text-gray-500 dark:text-gray-500">
            請嘗試其他篩選條件
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { projects } from '@/data/mockData'

const selectedFilter = ref('all')

// Get unique tags for filter buttons
const uniqueTags = computed(() => {
  const allTags = projects.flatMap(project => project.tags)
  return [...new Set(allTags)].sort()
})

// Filter projects based on selected filter
const filteredProjects = computed(() => {
  if (selectedFilter.value === 'all') {
    return projects.sort((a, b) => b.year - a.year) // Sort by year, newest first
  }
  
  return projects
    .filter(project => project.tags.includes(selectedFilter.value))
    .sort((a, b) => b.year - a.year)
})
</script>