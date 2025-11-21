<template>
  <div class="blog">
    <!-- Hero Section -->
    <section class="py-20 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800">
      <div class="container-custom">
        <div class="text-center" data-aos="fade-up">
          <h1 class="text-4xl md:text-6xl font-bold text-gray-800 dark:text-white mb-6">
            技術文章
            <span class="text-primary-600 dark:text-primary-400">.</span>
          </h1>
          <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            分享我在前端開發路上的學習心得、技術實戰經驗和最新趨勢觀察
          </p>
        </div>
      </div>
    </section>

    <!-- Blog Posts -->
    <section class="py-20 bg-white dark:bg-gray-900">
      <div class="container-custom">
        <div class="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <article 
            v-for="(post, index) in blogPosts" 
            :key="post.id"
            class="card card-hover"
            :data-aos="'fade-up'"
            :data-aos-delay="index * 200"
          >
            <div v-if="post.coverImage" class="mb-6">
              <img 
                :src="post.coverImage" 
                :alt="post.title"
                class="w-full h-48 object-cover rounded-lg"
              />
            </div>
            
            <div class="p-6">
              <div class="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
                <span>{{ formatDate(post.publishDate) }}</span>
                <span class="mx-2">•</span>
                <span>{{ post.readTime }} 分鐘閱讀</span>
              </div>
              
              <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-3 hover:text-primary-600 dark:hover:text-primary-400 transition-colors cursor-pointer">
                {{ post.title }}
              </h2>
              
              <p class="text-gray-600 dark:text-gray-300 mb-4">
                {{ post.excerpt }}
              </p>
              
              <div class="flex flex-wrap gap-2 mb-4">
                <span 
                  v-for="tag in post.tags" 
                  :key="tag"
                  class="px-3 py-1 text-xs bg-secondary-100 dark:bg-secondary-900 text-secondary-800 dark:text-secondary-200 rounded-full"
                >
                  {{ tag }}
                </span>
              </div>
              
              <button class="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors">
                閱讀更多 →
              </button>
            </div>
          </article>
        </div>

        <!-- Coming Soon Message -->
        <div 
          v-if="blogPosts.length === 0"
          class="text-center py-20"
          data-aos="fade-up"
        >
          <div class="text-gray-400 dark:text-gray-600 mb-4">
            <FontAwesomeIcon icon="edit" class="text-6xl" />
          </div>
          <h3 class="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
            文章準備中
          </h3>
          <p class="text-gray-500 dark:text-gray-500">
            精彩的技術分享即將上線，敬請期待！
          </p>
        </div>

        <!-- Newsletter Signup -->
        <div class="mt-20 text-center" data-aos="fade-up">
          <div class="bg-primary-50 dark:bg-primary-900/20 rounded-2xl p-8 max-w-md mx-auto">
            <h3 class="text-xl font-bold text-gray-800 dark:text-white mb-4">
              訂閱更新通知
            </h3>
            <p class="text-gray-600 dark:text-gray-300 mb-6">
              獲取最新技術文章和學習資源
            </p>
            <div class="flex gap-4">
              <input
                type="email"
                placeholder="請輸入您的Email"
                class="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button class="btn-primary whitespace-nowrap">
                訂閱
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { blogPosts } from '@/data/mockData'

// Format date helper
const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}
</script>