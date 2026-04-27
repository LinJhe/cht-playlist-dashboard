# 中華電信歌單管理系統

使用 **Vue 3、TypeScript、Pinia** 製作的歌單管理前端專案，支援歌曲搜尋、分類篩選、收藏切換、YouTube 播放、新增與刪除歌單，並使用 localStorage 保存資料。

## Demo

- Netlify Demo: https://cht-playlis-upgrade-vite-vue-ts.netlify.app/
- GitHub Repository: https://github.com/LinJhe/cht-playlist-dashboard

## 使用技術

- Vue 3
- TypeScript
- Pinia
- Vite
- HTML / CSS
- localStorage
- Netlify

## 功能特色

- 歌曲關鍵字搜尋
- 歌曲分類篩選
- 收藏歌曲功能
- YouTube 播放彈窗
- 新增歌曲
- 刪除歌曲
- localStorage 本地資料保存
- 藍白企業風格介面設計

## 專案說明

本專案原先以單檔前端方式實作，後續重構升級為 **Vue 3 + TypeScript + Pinia** 架構。

重構後將資料狀態、畫面呈現與型別定義分離，使專案更容易維護與擴充。

## 專案架構

- src/App.vue：主要畫面
- src/stores/playlist.ts：Pinia 狀態管理
- src/types/song.ts：歌曲資料型別
- src/style.css：整體樣式
- public/images：歌曲圖片資源

## 本機執行方式

1. 安裝套件

npm install

2. 啟動開發伺服器

npm run dev

3. 建置正式版本

npm run build

## 學習重點

本專案展示了：

- Vue 3 Composition API 基礎應用
- TypeScript 型別定義
- Pinia 狀態管理
- localStorage 資料保存
- 前端專案工程化結構
- 靜態網站部署流程

## 作者

- GitHub: https://github.com/LinJhe
