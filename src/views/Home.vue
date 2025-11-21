<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
      <!-- 日系普普風漸層背景 -->
      <div class="absolute inset-0 gradient-pop-warm dark:bg-gradient-to-br dark:from-gray-900 dark:via-gray-800 dark:to-purple-900"></div>
      
      <!-- 彩色浮動裝飾元素 -->
      <div class="absolute inset-0 overflow-hidden">
        <!-- 大型黃色圓形 -->
        <div class="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-gradient-to-br from-primary-300 to-primary-500 opacity-60 animate-float-slow drop-shadow-pop-yellow"></div>
        
        <!-- 中型綠色圓形 -->
        <div class="absolute top-1/4 -left-24 w-80 h-80 rounded-full bg-gradient-to-br from-secondary-300 to-secondary-500 opacity-50 animate-float drop-shadow-pop-green"></div>
        
        <!-- 小型紫色圓形 -->
        <div class="absolute bottom-1/4 right-16 w-48 h-48 rounded-full bg-gradient-to-br from-accent-purple to-purple-600 opacity-40 animate-float-fast"></div>
        
        <!-- 橘色橢圓形 -->
        <div class="absolute top-1/2 right-1/4 w-64 h-32 rounded-full bg-gradient-to-r from-accent-orange to-orange-500 opacity-30 animate-bounce-gentle transform rotate-45"></div>
        
        <!-- 小型藍色圓形 -->
        <div class="absolute bottom-32 left-1/4 w-40 h-40 rounded-full bg-gradient-to-br from-accent-blue to-blue-500 opacity-35 animate-pulse-soft"></div>
        
        <!-- 星形裝飾 -->
        <div class="absolute top-20 left-1/3 w-16 h-16 opacity-40 animate-wave">
          <div class="w-full h-full bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full"></div>
        </div>
        
        <!-- 三角形裝飾 -->
        <div class="absolute bottom-20 right-1/3 w-0 h-0 opacity-30 animate-bounce-gentle" 
             style="border-left: 30px solid transparent; border-right: 30px solid transparent; border-bottom: 52px solid rgba(168, 85, 247, 0.5);"></div>
      </div>

      <div class="container-custom text-center relative z-10" data-aos="fade-up" data-aos-duration="1000">
        <!-- 主標題 -->
        <h1 class="text-6xl md:text-8xl font-black mb-8 leading-tight">
          <span class="block text-gray-800 dark:text-white mb-2 drop-shadow-lg">你好，我是</span>
          <span class="block text-gradient-pop text-7xl md:text-9xl drop-shadow-colorful animate-pulse-soft">
            {{ userProfile.name }}
          </span>
        </h1>
        
        <!-- 副標題 -->
        <div class="relative mb-12">
          <p class="text-2xl md:text-3xl font-bold text-gray-700 dark:text-gray-200 mb-4 bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm rounded-full px-8 py-4 inline-block shadow-lg border-2 border-primary-200 dark:border-primary-700">
            {{ userProfile.title }}
          </p>
        </div>
        
        <!-- 描述文字 -->
        <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-16 max-w-3xl mx-auto leading-relaxed bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-3xl px-8 py-6 shadow-lg">
          {{ userProfile.shortBio }}
        </p>
        
        <!-- 行動按鈕 -->
        <div class="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
          <RouterLink to="/contact" class="btn-primary shadow-2xl">
            <FontAwesomeIcon icon="envelope" class="mr-3 text-lg" />
            <span class="text-lg">聯絡我</span>
          </RouterLink>
          
          <a :href="userProfile.socialLinks.github" target="_blank" rel="noopener" class="btn-secondary shadow-2xl">
            <FontAwesomeIcon icon="['fab', 'github']" class="mr-3 text-lg" />
            <span class="text-lg">查看作品</span>
          </a>
        </div>

        <!-- 滾動指示器 -->
        <div class="absolute bottom-12 left-1/2 transform -translate-x-1/2" data-aos="fade-up" data-aos-delay="1500">
          <div class="w-8 h-12 border-3 border-primary-400 dark:border-primary-500 rounded-full flex justify-center animate-bounce-gentle bg-white/30 backdrop-blur-sm shadow-lg">
            <div class="w-2 h-4 bg-gradient-to-b from-primary-500 to-secondary-500 rounded-full mt-2 animate-pulse"></div>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-400 mt-3 font-medium">向下滾動</p>
        </div>
      </div>
    </section>

    <!-- About Me Section -->
    <section class="py-24 relative overflow-hidden">
      <!-- 反向綠黃漸層背景 -->
      <div class="absolute inset-0 gradient-pop-cool dark:bg-gradient-to-br dark:from-green-900/20 dark:via-gray-900 dark:to-yellow-900/20"></div>
      
      <!-- 背景裝飾元素 -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute top-1/4 -right-20 w-72 h-72 rounded-full bg-gradient-to-bl from-secondary-200 to-secondary-400 opacity-30 animate-float-slow"></div>
        <div class="absolute bottom-1/4 -left-20 w-64 h-64 rounded-full bg-gradient-to-tr from-primary-200 to-primary-400 opacity-25 animate-float"></div>
        <div class="absolute top-1/2 left-1/2 w-48 h-48 rounded-full bg-gradient-to-br from-accent-purple to-purple-400 opacity-20 animate-pulse-soft transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div class="container-custom relative z-10">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <!-- Photo Side -->
          <div class="order-2 lg:order-1" data-aos="fade-right">
            <div class="relative">
              <!-- 主要照片容器 -->
              <div class="aspect-square rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/50 backdrop-blur-sm bg-gradient-to-br from-white/20 to-white/10">
                <img 
                  :src="userProfile.avatar" 
                  :alt="userProfile.name + '的照片'"
                  class="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <!-- 日系普普風裝飾元素 -->
              <div class="absolute -top-6 -left-6 w-20 h-20 rounded-full bg-gradient-to-br from-primary-300 to-primary-500 opacity-80 animate-bounce-gentle shadow-lg"></div>
              <div class="absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-br from-secondary-300 to-secondary-500 opacity-70 animate-float shadow-lg"></div>
              <div class="absolute top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-br from-accent-purple to-purple-500 opacity-60 animate-pulse-soft"></div>
              <div class="absolute -bottom-2 -left-2 w-16 h-16 bg-gradient-to-r from-accent-orange to-orange-500 opacity-50 animate-wave transform rotate-45" style="border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%"></div>
            </div>
          </div>

          <!-- Content Side -->
          <div class="order-1 lg:order-2" data-aos="fade-left">
            <h2 class="text-5xl md:text-6xl font-black mb-8 leading-tight">
              <span class="text-gradient-pop drop-shadow-lg">關於我</span>
              <span class="text-4xl text-primary-500 animate-bounce-gentle inline-block ml-2">✨</span>
            </h2>
            
            <!-- 自介內容 -->
            <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm rounded-3xl p-8 mb-8 shadow-xl border-2 border-primary-200/30 dark:border-primary-700/30">
              <p class="text-xl text-gray-700 dark:text-gray-200 leading-relaxed font-medium">
                {{ userProfile.longBio }}
              </p>
            </div>
            
            <!-- Skills Tags -->
            <div class="mb-10">
              <h3 class="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center">
                <span class="text-gradient-pop">技能標籤</span>
                <span class="text-2xl ml-2 animate-wave">🚀</span>
              </h3>
              <div class="flex flex-wrap gap-4">
                <span 
                  v-for="(skill, index) in userProfile.skills" 
                  :key="skill"
                  class="px-6 py-3 bg-gradient-to-r from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900 text-gray-800 dark:text-white rounded-full text-lg font-bold hover:scale-105 transition-all duration-300 shadow-lg border-2 border-primary-200 dark:border-primary-700 cursor-default animate-float"
                  :style="{ animationDelay: index * 0.1 + 's' }"
                >
                  {{ skill }}
                </span>
              </div>
            </div>
            
            <!-- Social Links -->
            <div class="flex space-x-6">
              <a 
                :href="userProfile.socialLinks.github" 
                target="_blank" 
                rel="noopener"
                class="group p-4 bg-gradient-to-br from-gray-800 to-gray-900 text-white rounded-2xl hover:scale-110 transition-all duration-300 shadow-xl border-2 border-white/20 hover:border-primary-400"
              >
                <FontAwesomeIcon icon="['fab', 'github']" class="text-2xl group-hover:animate-bounce-gentle" />
              </a>
              <a 
                :href="userProfile.socialLinks.linkedin" 
                target="_blank" 
                rel="noopener"
                class="group p-4 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl hover:scale-110 transition-all duration-300 shadow-xl border-2 border-white/20 hover:border-primary-400"
              >
                <FontAwesomeIcon icon="['fab', 'linkedin']" class="text-2xl group-hover:animate-bounce-gentle" />
              </a>
              <a 
                :href="`mailto:${userProfile.email}`"
                class="group p-4 bg-gradient-to-br from-primary-500 to-secondary-500 text-white rounded-2xl hover:scale-110 transition-all duration-300 shadow-xl border-2 border-white/20 hover:border-primary-400"
              >
                <FontAwesomeIcon icon="envelope" class="text-2xl group-hover:animate-bounce-gentle" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Projects Section -->
    <section class="py-24 relative overflow-hidden">
      <!-- 多彩漸層背景 -->
      <div class="absolute inset-0 gradient-pop-vibrant dark:bg-gradient-to-br dark:from-yellow-900/15 dark:via-green-900/20 dark:to-purple-900/15"></div>
      
      <!-- 背景裝飾幾何圖形 -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-primary-300 to-primary-500 opacity-20 animate-float transform rotate-45" style="clip-path: polygon(50% 0%, 0% 100%, 100% 100%)"></div>
        <div class="absolute top-1/3 right-20 w-40 h-40 bg-gradient-to-bl from-secondary-300 to-secondary-500 opacity-25 animate-pulse-soft rounded-full"></div>
        <div class="absolute bottom-20 left-1/4 w-24 h-24 bg-gradient-to-tr from-accent-purple to-purple-500 opacity-30 animate-bounce-gentle transform rotate-12"></div>
        <div class="absolute bottom-1/3 right-1/4 w-36 h-36 bg-gradient-to-r from-accent-orange to-orange-500 opacity-20 animate-float-slow" style="clip-path: polygon(25% 0%, 100% 0%, 75% 100%, 0% 100%)"></div>
      </div>

      <div class="container-custom relative z-10">
        <!-- Section Header -->
        <div class="text-center mb-20" data-aos="fade-up">
          <h2 class="text-6xl md:text-7xl font-black mb-8 leading-tight">
            <span class="text-gradient-pop drop-shadow-lg">精選作品</span>
            <span class="text-4xl text-secondary-500 animate-bounce-gentle inline-block ml-4">🎨</span>
          </h2>
          <div class="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-3xl p-8 max-w-3xl mx-auto shadow-xl border-2 border-primary-200/30 dark:border-primary-700/30">
            <p class="text-xl text-gray-700 dark:text-gray-200 leading-relaxed font-medium">
              以下是我最引以為傲的專案作品，展示了我在前端開發領域的創意與技術能力 ✨
            </p>
          </div>
        </div>

        <!-- Projects Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
          <div 
            v-for="(project, index) in featuredProjects" 
            :key="project.id"
            class="group card card-hover card-pop transform-gpu"
            :data-aos="'fade-up'"
            :data-aos-delay="index * 200"
          >
            <!-- Project Image -->
            <div class="relative overflow-hidden rounded-2xl mb-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm">
              <img 
                :src="project.coverImage" 
                :alt="project.title + '的截圖'"
                class="w-full h-56 object-cover transition-all duration-500 group-hover:scale-110 group-hover:rotate-1"
              />
              
              <!-- Overlay with buttons -->
              <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-6">
                <div class="flex space-x-4">
                  <a 
                    v-if="project.demoUrl"
                    :href="project.demoUrl" 
                    target="_blank" 
                    rel="noopener"
                    class="px-6 py-3 bg-gradient-to-r from-white to-gray-100 text-gray-800 rounded-2xl hover:scale-105 transition-all duration-300 flex items-center font-bold shadow-lg border-2 border-white/30"
                  >
                    <FontAwesomeIcon icon="external-link-alt" class="mr-2" />
                    Demo
                  </a>
                  <a 
                    v-if="project.repoUrl"
                    :href="project.repoUrl" 
                    target="_blank" 
                    rel="noopener"
                    class="px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-2xl hover:scale-105 transition-all duration-300 flex items-center font-bold shadow-lg border-2 border-white/30"
                  >
                    <FontAwesomeIcon icon="['fab', 'github']" class="mr-2" />
                    Code
                  </a>
                </div>
              </div>
              
              <!-- Featured Badge -->
              <div class="absolute top-4 left-4 bg-gradient-to-r from-primary-400 to-secondary-400 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg border-2 border-white/30 animate-pulse">
                ⭐ 精選
              </div>
            </div>
            
            <!-- Project Content -->
            <div class="p-6">
              <h3 class="text-2xl font-black text-gray-800 dark:text-white mb-4 group-hover:text-gradient-pop transition-all duration-300">
                {{ project.title }}
              </h3>
              
              <p class="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {{ project.description }}
              </p>
              
              <!-- Technology Tags -->
              <div class="flex flex-wrap gap-3 mb-6">
                <span 
                  v-for="(tag, tagIndex) in project.tags" 
                  :key="tag"
                  class="px-4 py-2 bg-gradient-to-r from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900 text-gray-800 dark:text-white rounded-full text-sm font-bold hover:scale-105 transition-all duration-300 shadow-md border border-primary-200 dark:border-primary-700 animate-float"
                  :style="{ animationDelay: (tagIndex * 0.1) + 's' }"
                >
                  {{ tag }}
                </span>
              </div>
              
              <!-- Project Year -->
              <div class="flex items-center justify-between">
                <span class="text-lg font-bold text-primary-600 dark:text-primary-400">
                  {{ project.year }}年
                </span>
                <span class="text-2xl animate-bounce-gentle">🚀</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Call to Action -->
        <div class="text-center" data-aos="fade-up" data-aos-delay="600">
          <RouterLink to="/projects" class="btn-primary shadow-2xl text-xl">
            <span class="mr-3">查看所有作品</span>
            <FontAwesomeIcon icon="external-link-alt" class="animate-bounce-gentle" />
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { userProfile, projects } from '@/data/mockData'

// Get featured projects (first 3 projects)
const featuredProjects = computed(() => 
  projects.filter(project => project.featured).slice(0, 3)
)
</script>