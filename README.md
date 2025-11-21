# 個人作品集網站 (Personal Portfolio Website)

基於 Vue 3 + TypeScript + Tailwind CSS 建立的現代化個人作品集網站，完全遵循 SDD (規格驅動開發) 方式建置。

## ✨ 功能特色

- **現代化技術棧**: Vue 3 + TypeScript + Vite + Tailwind CSS
- **響應式設計**: 完美支援手機、平板、桌機三種尺寸
- **深色模式**: 支援淺色/深色主題切換，自動偵測系統偏好
- **流暢動畫**: 整合 AOS 動畫庫，提供豐富的視覺效果
- **SEO 優化**: 完整的 Meta 標籤設置與 Open Graph 支援
- **無障礙設計**: 遵循 WCAG 標準，確保良好的可訪問性
- **GitHub Pages 部署**: 自動化部署工作流程

## 🎨 設計系統

### 色彩配置
- **主要色系**: 森林綠 (#379954)
- **次要色系**: 鵝蛋黃 (#fde047)
- **最大寬度**: 1440px
- **容器邊距**: 24px

### 頁面結構
- `/` - 首頁 (Hero、關於我、精選作品、聯絡方式)
- `/projects` - 完整作品列表
- `/blog` - 技術文章
- `/contact` - 聯絡我

## 🛠️ 技術棧

- **Framework**: Vue 3 (Composition API + Script Setup)
- **Language**: TypeScript
- **Build Tool**: Vite
- **Router**: Vue Router 4
- **Styling**: Tailwind CSS
- **Icons**: FontAwesome
- **State Management**: Pinia
- **Animations**: AOS (Animate On Scroll)
- **Deployment**: GitHub Pages

## 🚀 快速開始

### 安裝依賴
```bash
npm install
```

### 開發模式
```bash
npm run dev
```

### 建置專案
```bash
npm run build
```

### 預覽建置結果
```bash
npm run preview
```

### 型別檢查
```bash
npm run type-check
```

## 📁 專案結構

```
src/
├── assets/          # 靜態資源
│   └── styles/      # 樣式檔案
├── components/      # 共用元件
├── views/          # 頁面元件
├── router/         # 路由設定
├── types/          # TypeScript 型別定義
├── data/           # 模擬資料 (待替換為真實資料)
└── main.ts         # 應用程式入口點
```

## 📝 資料客製化

所有的個人資料都標記有 TODO 註解，方便您替換為真實資料：

1. **個人檔案** (`src/data/mockData.ts` - `userProfile`)
   - 姓名、職稱、簡介
   - 聯絡資訊、社群連結
   - 技能標籤、個人照片

2. **專案作品** (`src/data/mockData.ts` - `projects`)
   - 專案標題、描述、技術標籤
   - 專案截圖、Demo 連結、GitHub 連結

3. **工作經歷** (`src/data/mockData.ts` - `experiences`)
   - 公司名稱、職位、任職期間
   - 工作內容描述

4. **部落格文章** (`src/data/mockData.ts` - `blogPosts`)
   - 文章標題、摘要、內容
   - 發布日期、標籤

## 🎯 SEO 設置

專案已預設 SEO 優化設定，包含：

- Meta 標籤 (description, keywords, author)
- Open Graph 標籤 (Facebook 分享)
- Twitter Card 標籤
- Structured Data 準備

請記得更新 `index.html` 中的相關資訊以符合您的個人資料。

## 🚀 部署到 GitHub Pages

1. Fork 或下載此專案到您的 GitHub 帳號
2. 修改 `vite.config.ts` 中的 `base` 設定為您的 repository 名稱
3. 推送到 `main` 分支，GitHub Actions 會自動部署到 GitHub Pages

### 手動部署
```bash
npm run build
# 將 dist 資料夾內容部署到您的託管服務
```

## 🎨 客製化指南

### 修改色彩主題
編輯 `tailwind.config.js` 中的色彩設定：

```javascript
colors: {
  primary: {
    // 您的主要色彩
  },
  secondary: {
    // 您的次要色彩
  }
}
```

### 新增頁面
1. 在 `src/views/` 建立新的 Vue 元件
2. 在 `src/router/index.ts` 新增路由設定
3. 在導航選單中新增連結

### 修改動畫效果
所有動畫都使用 AOS 庫，可以透過 `data-aos` 屬性自訂：

```vue
<div data-aos="fade-up" data-aos-delay="200">
  <!-- 您的內容 -->
</div>
```

## 📊 效能最佳化

- **代碼分割**: 路由層級的懶載入
- **圖片最佳化**: Unsplash 提供的高品質圖片
- **字體最佳化**: Google Fonts 預載入
- **快取策略**: Vite 建置最佳化

## 🐛 常見問題

### Q: 如何修改個人資料？
A: 編輯 `src/data/mockData.ts` 檔案，所有需要替換的地方都有 TODO 註解。

### Q: 如何新增更多專案？
A: 在 `src/data/mockData.ts` 的 `projects` 陣列中新增物件即可。

### Q: 如何自訂主題色彩？
A: 修改 `tailwind.config.js` 中的色彩設定，並在 CSS 變數中更新對應色值。

### Q: 部署後樣式失效？
A: 檢查 `vite.config.ts` 中的 `base` 設定是否正確對應您的 GitHub repository 名稱。

## 📄 授權

MIT License - 可自由使用於個人和商業專案。

## 🤝 貢獻

歡迎提交 Issue 和 Pull Request 來改善此專案！

---

**建置時間**: 2025年11月  
**技術支援**: Vue 3 + TypeScript + Tailwind CSS

---

## 🔧 網站品質自動檢查工具

本專案同時包含自動化網站品質檢查功能，可透過以下指令執行：

```bash
npm run check:all
```

### 檢查項目包括:

#### HTML/SEO 基礎檢查 (8 項)
- ✅ 基本 HTML 結構
- ✅ 語言屬性
- ✅ 字元編碼
- ✅ 頁面標題
- ✅ 網頁描述
- ✅ 主標題
- ✅ 圖片替代文字
- ✅ 連結有效性

#### 響應式設計檢查 (3 項)
- ✅ 手機版 (320px) 無水平捲動
- ✅ 平板版 (768px) 無水平捲動
- ✅ 桌機版 (1440px) 無水平捲動

GitHub Actions 會在每次推送到 `main` 分支時自動執行這些檢查。
