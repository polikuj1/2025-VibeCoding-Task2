import type { UserProfile, Project, Experience, BlogPost } from '@/types'

/**
 * 個人檔案假資料
 * TODO: 請替換為您的真實資料
 */
export const userProfile: UserProfile = {
  name: '張小明', // TODO: 替換為您的真實姓名
  title: '前端開發工程師', // TODO: 替換為您的職位
  shortBio: '熱愛創新的前端開發者，專注於打造優質的使用者體驗', // TODO: 替換為您的一句話簡介
  email: 'ming.zhang@example.com', // TODO: 替換為您的真實email
  location: '台北, 台灣', // TODO: 替換為您的所在地
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face', // TODO: 替換為您的真實照片
  socialLinks: {
    github: 'https://github.com/yourusername', // TODO: 替換為您的GitHub
    linkedin: 'https://linkedin.com/in/yourusername', // TODO: 替換為您的LinkedIn
    twitter: 'https://twitter.com/yourusername' // TODO: 替換為您的Twitter (可選)
  },
  skills: [ // TODO: 替換為您的真實技能
    'Vue.js', 'React', 'TypeScript', 'JavaScript',
    'Tailwind CSS', 'Node.js', 'Git', 'Figma',
    'Responsive Design', 'Web Performance'
  ],
  longBio: `我是一位充滿熱忱的前端開發工程師，擁有3年以上的網頁開發經驗。專精於現代前端技術棧，包括Vue.js、React和TypeScript。我熱愛學習新技術，並致力於打造出色的使用者體驗。` // TODO: 替換為您的詳細自介
}

/**
 * 專案假資料
 * TODO: 請替換為您的真實專案
 */
export const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce 購物平台', // TODO: 替換為您的真實專案名稱
    description: '使用Vue 3和Node.js打造的全端電商平台，支援購物車、付款和訂單管理功能',
    coverImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
    tags: ['Vue 3', 'TypeScript', 'Node.js', 'MongoDB'],
    demoUrl: 'https://demo-ecommerce.example.com',
    repoUrl: 'https://github.com/yourusername/ecommerce',
    featured: true,
    year: 2024
  },
  {
    id: 2,
    title: '任務管理系統', // TODO: 替換為您的真實專案名稱
    description: '響應式任務管理應用程式，具備拖拉排序、進度追蹤和團隊協作功能',
    coverImage: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
    tags: ['React', 'Redux', 'Firebase', 'Material-UI'],
    demoUrl: 'https://task-manager.example.com',
    repoUrl: 'https://github.com/yourusername/task-manager',
    featured: true,
    year: 2024
  },
  {
    id: 3,
    title: '天氣預報App', // TODO: 替換為您的真實專案名稱
    description: '整合第三方API的天氣預報應用，支援地理位置定位和7日預報',
    coverImage: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop',
    tags: ['JavaScript', 'CSS3', 'Weather API', 'PWA'],
    demoUrl: 'https://weather-app.example.com',
    repoUrl: 'https://github.com/yourusername/weather-app',
    featured: true,
    year: 2023
  },
  {
    id: 4,
    title: '部落格系統', // TODO: 替換為您的真實專案名稱
    description: '靜態網站生成器打造的個人部落格，支援Markdown寫作和SEO優化',
    coverImage: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=400&fit=crop',
    tags: ['Nuxt.js', 'Markdown', 'Tailwind CSS', 'Netlify'],
    demoUrl: 'https://blog.example.com',
    repoUrl: 'https://github.com/yourusername/blog',
    featured: false,
    year: 2023
  }
]

/**
 * 工作經歷假資料
 * TODO: 請替換為您的真實工作經歷
 */
export const experiences: Experience[] = [
  {
    company: 'TechCorp 科技公司', // TODO: 替換為您的真實公司名稱
    position: '前端開發工程師',
    period: '2022 - 現在',
    description: [
      '負責開發和維護公司主要產品的前端介面',
      '使用Vue.js和TypeScript重構遺留系統，提升40%的開發效率',
      '建立組件庫和設計系統，統一產品視覺體驗',
      '協同UI/UX設計師優化使用者體驗，提升用戶滿意度'
    ],
    logo: 'https://via.placeholder.com/100x50/4ade80/ffffff?text=TechCorp'
  },
  {
    company: 'StartupXYZ 新創公司', // TODO: 替換為您的真實公司名稱
    position: '初級前端開發者',
    period: '2021 - 2022',
    description: [
      '參與多個客戶專案的前端開發工作',
      '學習和應用現代前端工具鏈，包括Webpack、Vite等',
      '配合後端團隊完成API整合和資料處理',
      '參與代碼審查和技術分享會議'
    ],
    logo: 'https://via.placeholder.com/100x50/fde047/000000?text=StartupXYZ'
  }
]

/**
 * 部落格文章假資料
 * TODO: 請替換為您的真實文章
 */
export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Vue 3 Composition API 實戰技巧', // TODO: 替換為您的真實文章標題
    excerpt: '分享在實際專案中使用Vue 3 Composition API的心得和最佳實務',
    content: '文章內容...', // TODO: 替換為完整文章內容
    publishDate: '2024-03-15',
    readTime: 8,
    tags: ['Vue.js', 'Composition API', 'Frontend'],
    coverImage: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop'
  },
  {
    id: 2,
    title: 'TypeScript 在前端專案中的應用', // TODO: 替換為您的真實文章標題
    excerpt: '探討TypeScript如何提升前端專案的開發體驗和代碼品質',
    content: '文章內容...', // TODO: 替換為完整文章內容
    publishDate: '2024-02-28',
    readTime: 12,
    tags: ['TypeScript', 'JavaScript', 'Best Practices'],
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop'
  }
]