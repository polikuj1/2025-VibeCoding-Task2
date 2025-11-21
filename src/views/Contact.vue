<template>
  <div class="contact">
    <!-- Hero Section -->
    <section class="py-20 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800">
      <div class="container-custom">
        <div class="text-center" data-aos="fade-up">
          <h1 class="text-4xl md:text-6xl font-bold text-gray-800 dark:text-white mb-6">
            聯絡我
            <span class="text-primary-600 dark:text-primary-400">.</span>
          </h1>
          <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            有任何專案合作、技術交流或工作機會歡迎與我聯繫
          </p>
        </div>
      </div>
    </section>

    <!-- Contact Content -->
    <section class="py-20 bg-white dark:bg-gray-900">
      <div class="container-custom">
        <div class="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <!-- Contact Info -->
          <div data-aos="fade-right">
            <h2 class="text-3xl font-bold text-gray-800 dark:text-white mb-8">
              讓我們開始對話
            </h2>
            
            <div class="space-y-6 mb-8">
              <!-- Email -->
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon="envelope" class="text-primary-600 dark:text-primary-400 text-xl" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-800 dark:text-white mb-1">Email</h3>
                  <a 
                    :href="`mailto:${userProfile.email}`"
                    class="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    {{ userProfile.email }}
                  </a>
                </div>
              </div>
              
              <!-- Location -->
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-secondary-100 dark:bg-secondary-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon="map-marker-alt" class="text-secondary-600 dark:text-secondary-400 text-xl" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-800 dark:text-white mb-1">位置</h3>
                  <p class="text-gray-600 dark:text-gray-300">{{ userProfile.location }}</p>
                </div>
              </div>
              
              <!-- Response Time -->
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon="clock" class="text-green-600 dark:text-green-400 text-xl" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-800 dark:text-white mb-1">回應時間</h3>
                  <p class="text-gray-600 dark:text-gray-300">通常在 24 小時內回覆</p>
                </div>
              </div>
            </div>

            <!-- Social Links -->
            <div>
              <h3 class="font-semibold text-gray-800 dark:text-white mb-4">社群媒體</h3>
              <div class="flex space-x-4">
                <a 
                  :href="userProfile.socialLinks.github" 
                  target="_blank" 
                  rel="noopener"
                  class="w-12 h-12 bg-gray-800 hover:bg-gray-700 text-white rounded-lg flex items-center justify-center transition-colors duration-300"
                  title="GitHub"
                >
                  <FontAwesomeIcon icon="['fab', 'github']" class="text-xl" />
                </a>
                
                <a 
                  :href="userProfile.socialLinks.linkedin" 
                  target="_blank" 
                  rel="noopener"
                  class="w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center transition-colors duration-300"
                  title="LinkedIn"
                >
                  <FontAwesomeIcon icon="['fab', 'linkedin']" class="text-xl" />
                </a>
                
                <a 
                  v-if="userProfile.socialLinks.twitter"
                  :href="userProfile.socialLinks.twitter" 
                  target="_blank" 
                  rel="noopener"
                  class="w-12 h-12 bg-blue-400 hover:bg-blue-500 text-white rounded-lg flex items-center justify-center transition-colors duration-300"
                  title="Twitter"
                >
                  <FontAwesomeIcon icon="['fab', 'twitter']" class="text-xl" />
                </a>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div data-aos="fade-left">
            <form @submit.prevent="submitForm" class="space-y-6">
              <div>
                <label for="name" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  姓名 *
                </label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  required
                  class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
                  placeholder="請輸入您的姓名"
                />
              </div>
              
              <div>
                <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email *
                </label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  required
                  class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
                  placeholder="請輸入您的Email"
                />
              </div>
              
              <div>
                <label for="subject" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  主旨 *
                </label>
                <input
                  id="subject"
                  v-model="form.subject"
                  type="text"
                  required
                  class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
                  placeholder="請簡述聯絡事由"
                />
              </div>
              
              <div>
                <label for="message" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  訊息內容 *
                </label>
                <textarea
                  id="message"
                  v-model="form.message"
                  rows="6"
                  required
                  class="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors resize-vertical"
                  placeholder="請詳述您的需求或想法..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                :disabled="isSubmitting"
                class="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FontAwesomeIcon 
                  :icon="isSubmitting ? 'spinner' : 'paper-plane'" 
                  :class="{ 'animate-spin': isSubmitting }"
                  class="mr-2" 
                />
                {{ isSubmitting ? '發送中...' : '發送訊息' }}
              </button>
            </form>

            <!-- Success Message -->
            <div 
              v-if="showSuccessMessage"
              class="mt-6 p-4 bg-green-100 dark:bg-green-900 border border-green-200 dark:border-green-800 rounded-lg"
            >
              <div class="flex items-center">
                <FontAwesomeIcon icon="check-circle" class="text-green-600 dark:text-green-400 mr-2" />
                <span class="text-green-800 dark:text-green-200 font-medium">
                  訊息已發送成功！我會盡快回覆您。
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { userProfile } from '@/data/mockData'

const isSubmitting = ref(false)
const showSuccessMessage = ref(false)

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const submitForm = async () => {
  isSubmitting.value = true
  
  try {
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Create mailto link as fallback
    const subject = encodeURIComponent(form.subject)
    const body = encodeURIComponent(
      `姓名: ${form.name}\nEmail: ${form.email}\n\n訊息:\n${form.message}`
    )
    const mailtoLink = `mailto:${userProfile.email}?subject=${subject}&body=${body}`
    
    // Open email client
    window.open(mailtoLink)
    
    // Reset form and show success message
    Object.assign(form, { name: '', email: '', subject: '', message: '' })
    showSuccessMessage.value = true
    
    // Hide success message after 5 seconds
    setTimeout(() => {
      showSuccessMessage.value = false
    }, 5000)
    
  } catch (error) {
    console.error('Form submission error:', error)
  } finally {
    isSubmitting.value = false
  }
}
</script>