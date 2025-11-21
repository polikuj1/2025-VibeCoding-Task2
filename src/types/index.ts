/** 
 * 個人檔案資料 (用於 About 區塊與 Meta 資訊)
 * TODO: 請替換為真實的個人資料
 */
export interface UserProfile {
  name: string
  title: string // 例如：Frontend Developer
  shortBio: string // 一句話簡介
  email: string
  location: string
  avatar: string // 個人照片路徑
  socialLinks: {
    github: string
    linkedin: string
    twitter?: string
  }
  skills: string[] // 技能標籤
  longBio: string // 詳細自介
}

/** 
 * 作品集/專案資料
 * TODO: 請替換為真實的專案資料
 */
export interface Project {
  id: string | number
  title: string
  description: string
  coverImage: string // 圖片路徑
  tags: string[] // 技術標籤，如 ['Vue', 'Firebase']
  demoUrl?: string // 演示連結 (選填)
  repoUrl?: string // GitHub 連結 (選填)
  featured: boolean // 是否為精選作品
  year: number // 完成年份
}

/** 
 * 工作經歷
 * TODO: 請替換為真實的工作經歷
 */
export interface Experience {
  company: string
  position: string
  period: string // 例如：2020 - Present
  description: string[] // 條列式工作內容
  logo?: string // 公司 logo 路徑
}

/**
 * 部落格文章 (如果需要)
 * TODO: 請替換為真實的文章資料
 */
export interface BlogPost {
  id: string | number
  title: string
  excerpt: string
  content: string
  publishDate: string
  readTime: number // 預估閱讀時間 (分鐘)
  tags: string[]
  coverImage?: string
}