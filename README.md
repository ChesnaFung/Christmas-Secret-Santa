# 🎄 聖誕交換禮物 · Secret Santa

一個專為朋友聖誕交換禮物設計嘅 Web App：
- **開新房間 / 房間代碼加入**：支援多群組，分享連結即入房。
- **互動聖誕樹**：每位參加者揀一款聖誕裝飾掛上樹，寫低禮物願望並設定 4 位個人 PIN。
- **抽籤前保密**：樹上只顯示參加者名稱同裝飾物，睇唔到其他人嘅願望內容。
- **房主鎖房抽籤**：房主輸入 4 位管理 PIN 即可鎖定房間並進行隨機錯位抽籤（保證無人抽中自己）。
- **PIN 碼查結果**：抽籤後，參加者用自己嘅名稱 + 4 位 PIN 先可以睇到抽中邊個同對方嘅願望。

---

## 本地開發 (Local Demo 模式)

無需任何外部帳號，直接用本機 `localStorage` 即可試玩全套流程：

```bash
npm install
npm run dev
```

---

## 接駁 Supabase 上線（雲端多人同步 + 防偷睇）

為防止朋友開 DevTools 偷睇願望或抽籤結果，所有敏感資料（願望、PIN、配對結果）都由 PostgreSQL `SECURITY DEFINER` RPC 處理，公開查詢只會回傳 `名 + 裝飾物`。

1. 登入 [Supabase](https://supabase.com/) 建立新 Project。
2. 打開 **SQL Editor**，貼上並執行 [`supabase/schema.sql`](./supabase/schema.sql) 入面所有 SQL。
3. 複製 `.env.example` 成 `.env`，填入 Project Settings -> API 嘅：
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
4. 重新啟動 `npm run dev`（或部署到 Vercel / Netlify 時喺 Environment Variables 加入上述兩個變數）。

---

## 推上 GitHub 並部署到 Vercel

1. Push 呢個 repo 上你嘅 GitHub。
2. 喺 Vercel 匯入該 GitHub repo（Framework Preset 選 Vite）。
3. 喺 Vercel Environment Variables 加入 `VITE_SUPABASE_URL` 同 `VITE_SUPABASE_ANON_KEY`。
4. Deploy 完成即可分享連結俾朋友玩！
