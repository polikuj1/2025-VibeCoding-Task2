```markdown
# Role & Context

你現在是「資深前端架構師」，我們將採用 SDD (規格驅動開發) 來建置我的 **個人品牌網站 (Personal Portfolio Website)**。
請根據下方的規格，協助我搭建專案基礎架構與核心頁面。

# 1. Tech Stack & Environment (技術環境)

- **Framework**: Vue 3 (Script Setup)
- **Language**: TypeScript
- **Build Tool**: Vite
- **Router**: Vue Router 4
- **Styling Strategy**: [Tailwind CSS]
- **Icon Set**: [FontAwesome]
- **State Management**: [Pinia]
- **Deployment Target**: [GitHub Pages]

如果需要圖片，請使用以下網站的素材

- **Image**: [https://unsplash.com/ja]

---

# 2. Global Configuration (全域配置)

## A. Design System Token (設計系統簡述)

請在實作時遵循以下視覺風格：

- **Color Palette (色系)**: - Primary Color: `[雙色搭配(森林綠、鵝蛋黃)]`
<!-- - **Typography (字體)**:
    - Headings: `[例如：Noto Sans TC, sans-serif]`
    - Body: `[例如：Inter, sans-serif]` -->
- **Layout Standards**:
  - Max Width: `[例如：1440px]`
  - Container: `[例如：置中對齊，左右 padding 24px]`

## B. Routing Structure (網站地圖)

專案包含以下頁面路由：

1. `/` (Home): 首頁，包含 Hero, About, Featured Projects。
2. `[/projects (完整作品列表)]`
3. `[/blog (技術文章)]`
4. `[/contact (聯絡我)]`

---

# 3. Data Schema Definition (資料結構定義)

這是本網站的核心資料模型，請基於此 Interface 進行開發：
資料部分請用假資料，並且幫我在每個區塊使用註解標記，方便我自己替換真實資料

/\*_ 1. 個人檔案資料 (用於 About 區塊與 Meta 資訊) _/
interface UserProfile {
name: string;
title: string; // 例如：Frontend Developer
shortBio: string; // 一句話簡介
// [其他欄位，例如：email, location, socialLinks: { github: string, linkedin: string }]
}

/\*_ 2. 作品集/專案資料 _/
interface Project {
id: string | number;
title: string;
description: string;
coverImage: string; // 圖片路徑
tags: string[]; // 技術標籤，如 ['Vue', 'Firebase']
demoUrl?: string; // 演示連結 (選填)
repoUrl?: string; // GitHub 連結 (選填)
}

/\*_ 3. 工作經歷  _/
interface Experience {
company: string;
position: string;
period: string; // 例如：2020 - Present
description: string[]; // 條列式工作內容
}

# 4. Page Specification: Home/Landing Page (首頁規格)

請針對 首頁 (Home View) 進行詳細實作，頁面需包含以下區塊（Sections）：

Section 1: Hero Section (主視覺)
顯示內容: [例如：大標題顯示名字、副標題顯示職位、Call to Action 按鈕(前往聯絡我)]

視覺風格: [例如：全螢幕高度 (100vh)、背景需有微動畫]

Section 2: About Me (關於我)
顯示內容: [例如：個人照片、簡短自介、技能標籤雲 (Tech Stack Tags)]

排版方式: [hero區塊請以有創意的方式呈現吸睛效果，其他區塊則是左右兩邊交叉布局]

Section 3: Featured Projects (精選作品)
資料來源: 取上方 Project 資料的前 [例如：3] 筆。

顯示方式: [例如：Grid 卡片式佈局 (RWD: 手機 1 欄 / 電腦 3 欄)]

卡片互動: [例如：滑鼠 Hover 時，有圖片煥然一新的效果，於下方漂浮出 View More 按鈕]

Section 4: Contact / Footer (頁尾)
顯示內容: [例如：Copyright 宣告、社群連結 Icon、Email 連結]

# 5. Functional Requirements (功能需求)

RWD 響應式設計: 必須完美支援 Mobile (<768px), Tablet, Desktop 三種尺寸。

Dark Mode: [是]

SEO Optimization: [是]

Animations: [AOS套件動畫，全站都要使用]
```
