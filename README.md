# CableCAD - 線材規格設計程式

![CableCAD Logo](https://img.shields.io/badge/CableCAD-Enhanced%20v2.1-blue?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

專業的線材規格設計與視覺化工具，支援連接器配置、針腳定義、熱縮套管設定等完整功能。

## ✨ 功能特色

### 核心功能
- 🎨 **視覺化設計** - 即時預覽線材規格圖面
- 🔌 **連接器配置** - 支援左右兩側連接器獨立設定
- 📍 **針腳定義** - 顏色、名稱、NC 狀態完整定義
- 🔵 **熱縮套管** - 顏色、長度、備註完整設定
- 📏 **尺寸標註** - 自動標註總長度和熱縮套管長度

### 進階功能
- 💾 **本地記憶** - 自動儲存設定到瀏覽器 LocalStorage
- 📂 **指定路徑儲存** - 支援 File System Access API，可選擇儲存位置
- 🎨 **線色模擬** - 左右兩側都顯示彩色線材模擬
- 🔄 **圖片旋轉** - 連接器圖片支援 0°/90°/180°/270° 旋轉
- 🪞 **圖片鏡像** - 支援水平和垂直翻轉
- 🎯 **固定比例** - 熱縮套管固定尺寸顯示，佈局更穩定
- 🌈 **自訂顏色** - 線材本體顏色可自由設定

### 匯出功能
- 📤 **PNG 匯出** - 高品質向量圖匯出
- 📤 **JPG 匯出** - 壓縮格式匯出
- 📱 **單一檔案版** - 獨立 HTML 檔案，方便分享

## 🚀 快速開始

### 線上使用（推薦）

**方法 1：正式版（多檔案）**
```bash
# 下載專案
git clone https://github.com/你的用戶名/CableCAD.git
cd CableCAD

# 用瀏覽器開啟
start index.html  # Windows
open index.html   # macOS
```

**方法 2：獨立版（單檔案）**
- 只需下載 `CableCAD_Standalone.html`
- 雙擊開啟即可使用
- 無需其他檔案

### 本地開發

```bash
# 克隆專案
git clone https://github.com/你的用戶名/CableCAD.git
cd CableCAD

# 直接開啟 index.html（無需建置）
# 或使用本地伺服器
python -m http.server 8000
# 然後訪問 http://localhost:8000
```

## 📸 功能展示

### 主介面
完整的設定面板和即時預覽

### 連接器圖片變換
- 旋轉：0°、90°、180°、270°
- 鏡像：水平翻轉、垂直翻轉

### 線材規格圖
- 左右兩側彩色線材模擬
- 熱縮套管獨立顯示
- 完整尺寸標註

## 🛠️ 技術架構

### 技術棧
- **HTML5** - 結構和語義化標記
- **CSS3** - 現代化樣式和動畫
- **Vanilla JavaScript** - 無框架依賴
- **Canvas API** - 圖形繪製和匯出

### 核心技術
- Canvas 2D Context 繪圖
- LocalStorage 資料持久化
- File System Access API 檔案儲存
- Canvas Transform API 圖片變換

### 瀏覽器支援
- ✅ Chrome / Edge 90+ (完整支援)
- ✅ Firefox 88+ (完整支援)
- ✅ Safari 14+ (部分功能降級)

## 📦 檔案結構

```
CableCAD/
├── index.html                      # 主頁面
├── app.js                          # JavaScript 程式碼
├── style.css                       # CSS 樣式
├── CableCAD_Standalone.html       # 獨立版本（包含所有功能）
├── .gitignore                      # Git 忽略檔案
└── README.md                       # 專案說明
```

## 💡 使用說明

### 基本操作

1. **設定線材規格**
   - 輸入線材型號和總長度
   - 選擇線材顏色

2. **配置連接器**
   - 輸入連接器型號
   - 上傳連接器圖片（可選）
   - 設定出線數量
   - 定義每個針腳

3. **設定熱縮套管**
   - 選擇顏色
   - 輸入長度
   - 添加備註（可選）

4. **圖片變換**
   - 選擇旋轉角度
   - 勾選鏡像選項

5. **匯出圖面**
   - 點擊「匯出 PNG」或「匯出 JPG」
   - 選擇儲存位置

### 進階功能

**本地記憶**
- 所有設定自動儲存
- 重新開啟時自動載入

**圖片變換**
- 旋轉：0°/90°/180°/270°
- 鏡像：水平/垂直翻轉
- 可組合使用

## 🎯 開發指南

### 修改樣式
編輯 `style.css` 即可調整視覺樣式

### 修改功能
編輯 `app.js` 來新增或修改功能

### 重新生成獨立版
```bash
# 使用 PowerShell 合併檔案
$html = Get-Content "index.html" -Raw -Encoding UTF8
$css = Get-Content "style.css" -Raw -Encoding UTF8
$js = Get-Content "app.js" -Raw -Encoding UTF8

# 建立獨立版本
# ... (詳見專案文檔)
```

## 📝 版本歷程

### v2.1 (2025-12-12)
- ✨ 新增連接器圖片旋轉功能（0°/90°/180°/270°）
- ✨ 新增連接器圖片鏡像功能（水平/垂直）
- 🐛 更新獨立版本包含最新功能

### v2.0 (2025-12-11)
- ✨ 6 個核心功能增強
- ✨ 左右兩側線色模擬
- ✨ 熱縮套管與線色獨立顯示
- ✨ 熱縮套管固定比例顯示
- ✨ 本地參數記憶
- ✨ 可指定路徑儲存
- ✨ 線材顏色可設定
- 🐛 修正右側重疊問題
- ✨ 新增熱縮套管備註顯示
- 📦 創建獨立檔案版本

### v1.0 (2025-12-10)
- 🎉 初始版本發布
- ✨ 基本線材設計功能
- 📤 PNG/JPG 匯出功能

## 🤝 貢獻

歡迎提交 Issue 和 Pull Request！

### 開發流程
1. Fork 本專案
2. 創建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交變更 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 開啟 Pull Request

## 📄 授權

本專案採用 MIT 授權條款 - 詳見 [LICENSE](LICENSE) 檔案

## 👤 作者

**您的名字**
- GitHub: [@你的用戶名](https://github.com/你的用戶名)

## 🙏 致謝

- Canvas API 繪圖功能
- File System Access API 檔案處理
- 所有使用者的寶貴建議

## 📞 聯絡方式

- 問題回報：[GitHub Issues](https://github.com/你的用戶名/CableCAD/issues)
- 功能建議：[GitHub Discussions](https://github.com/你的用戶名/CableCAD/discussions)

---

**⭐ 如果這個專案對您有幫助，請給個星星！**
