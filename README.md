<div align="center">
  <h1>🎨 CreatorWorkspace</h1>
  <p><strong>All-in-One Toolkit for Content Creators | Универсальный набор инструментов для контент-мейкеров</strong></p>

  <p>
    <a href="#-features">English</a> •
    <a href="#-возможности">Русский</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Platform-Web-blue?style=flat-square" alt="Platform">
    <img src="https://img.shields.io/badge/Stack-Node.js%20%2B%20Express-green?style=flat-square" alt="Stack">
    <img src="https://img.shields.io/badge/Languages-HTML%2C%20CSS%2C%20JavaScript-orange?style=flat-square" alt="Languages">
  </p>
</div>

---

## 📋 Description

**CreatorWorkspace** is a powerful, all-in-one web-based toolkit designed specifically for **content creators, social media managers, video editors, and digital artists**. Stop switching between dozens of tabs and apps — everything you need is here in one clean dashboard.

Built with a lightweight Node.js + Express backend and a beautiful, responsive frontend.

---

## ✨ Features

### 🔹 Instagram Video Downloader
Download Instagram videos by simply pasting the link. High-quality MP4 output.

### 🔹 YouTube Video Downloader
Download YouTube videos in up to 1080p quality. Paste any YouTube URL and get the video file directly.

### 🔹 Background Generator
Create custom colored backgrounds for thumbnails, posts, and banners. Choose from preset aspect ratios (9:16, 16:9, 1:1, 3:4) or use any custom color.

### 🔹 Remove Background
Remove image backgrounds automatically using AI (remove.bg API). Upload a photo and get a clean PNG with transparent background.

### 🔹 Image Sizer / Resizer
Resize and crop images to perfect social media dimensions. Supports all common formats:
- 1:1 (Instagram square)
- 9:16 (TikTok/Reels/Stories)
- 16:9 (YouTube thumbnails)
- 4:5, 3:4, 1.9:1, 3:1
- Custom dimensions

Fit, fill, or stretch modes. Background color fill for fitted images.

### 🔹 Materials Search
Search the web and find images directly from your dashboard. Dual-mode: web search + image search with infinite scroll.

### 🔹 Photopea Integration
Full-screen Photopea editor embedded directly in the app. Edit images without leaving your workspace.

### 🔹 Google Translate
Built-in page translation button (top-right corner) — translate the entire interface to 13+ languages instantly.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v16 or higher
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/itisislom/creatorworkspace.git

# Install dependencies
npm install

# Start the server
npm start
```

Open your browser and go to **http://localhost:3000**

#### One-click start (Windows)
Just double-click `start_server.bat` — it will install dependencies and start the server automatically.

### Build Executable (Windows)
```bash
npm run build
```
This creates a standalone `creator-tools.exe` — no Node.js required.

---

## 🛠 Tech Stack

| Component      | Technology                    |
|----------------|-------------------------------|
| Frontend       | HTML5, CSS3, Vanilla JavaScript |
| Backend        | Node.js, Express              |
| YouTube API    | yt-dlp (auto-downloaded)      |
| Image Search   | Bing Images API               |
| Web Search     | DuckDuckGo HTML API           |
| Remove BG      | remove.bg API                 |
| Photo Editor   | Photopea (iframe embed)       |
| Translation    | Google Translate Element      |

---

## 📂 Project Structure

```
creatorworkspace/
├── index.html          # Main dashboard
├── igdownload.html     # Instagram downloader
├── ytdownload.html     # YouTube downloader
├── bg.html             # Background generator
├── removebg.html       # Remove background tool
├── sizer.html          # Image resizer
├── materials.html      # Materials search
├── photopea.html       # Photopea editor wrapper
├── server.js           # Express backend
├── package.json        # Dependencies
├── start_server.bat    # Quick start script (Windows)
└── icon.ico            # Application icon
```

---

## 🔑 API Keys

The following API keys are included in the source for out-of-the-box functionality:
- **remove.bg** — for background removal

---

## 📄 License

This project is open source and available for personal and commercial use.

---

## 🤝 Contributing

Pull requests are welcome! Feel free to fork and improve the toolkit.

---

## 📬 Contact

Created by **Islom** ([@itisislom](https://github.com/itisislom))  
Perfect for Streamers, YouTubers, TikTokers, Instagram creators, and digital artists.

---

<br>

<div align="center">

# 🎨 CreatorWorkspace

## 📋 Описание

**CreatorWorkspace** — это мощный веб-инструментарий «всё в одном», созданный специально для **контент-мейкеров, SMM-менеджеров, видео-редакторов и цифровых художников**. Хватит прыгать между десятками вкладок и приложений — всё необходимое собрано в одном чистом и удобном дашборде.

---

## ✨ Возможности

### 🔹 Скачивание Instagram
Скачивайте видео из Instagram, просто вставив ссылку. Высокое качество MP4.

### 🔹 Скачивание YouTube
Загружайте видео с YouTube до 1080p. Вставьте любую ссылку и получите файл напрямую.

### 🔹 Генератор фонов
Создавайте цветные фоны для обложек, постов и баннеров. Выбирайте готовые форматы (9:16, 16:9, 1:1, 3:4) или любой цвет.

### 🔹 Удаление фона
Автоматически удаляйте фон с фото через AI (remove.bg API). Загрузите фото — получите PNG с прозрачным фоном.

### 🔹 Изменение размера
Обрезайте и меняйте размер изображений под идеальные пропорции соцсетей:
- 1:1 (Instagram квадрат)
- 9:16 (TikTok/Reels/Stories)
- 16:9 (YouTube обложки)
- 4:5, 3:4, 1.9:1, 3:1
- Свои размеры

Режимы: вписать, заполнить, растянуть. Выбор цвета фона.

### 🔹 Поиск материалов
Ищите в интернете и находите изображения прямо из дашборда. Два режима: веб-поиск + поиск картинок с бесконечной прокруткой.

### 🔹 Photopea
Полноэкранный редактор Photopea прямо в приложении. Редактируйте изображения, не выходя из рабочего пространства.

### 🔹 Google Translate
Встроенная кнопка перевода (справа сверху) — переведите интерфейс на 13+ языков мгновенно.

---

## 🚀 Быстрый старт

### Требования
- [Node.js](https://nodejs.org/) v16 или выше
- npm

### Установка

```bash
# Клонируйте репозиторий
git clone https://github.com/itisislom/creatorworkspace.git

# Установите зависимости
npm install

# Запустите сервер
npm start
```

Откройте браузер и перейдите на **http://localhost:3000**

#### Быстрый запуск (Windows)
Просто дважды кликните `start_server.bat` — он сам установит зависимости и запустит сервер.

### Сборка exe (Windows)
```bash
npm run build
```
Создаёт `creator-tools.exe` — Node.js не требуется.

---

## 🛠 Технологии

| Компонент       | Технология                    |
|----------------|-------------------------------|
| Фронтенд       | HTML5, CSS3, Vanilla JavaScript |
| Бэкенд         | Node.js, Express              |
| YouTube API    | yt-dlp (авто-загрузка)        |
| Поиск картинок | Bing Images API               |
| Веб-поиск      | DuckDuckGo HTML API           |
| Удаление фона  | remove.bg API                 |
| Фото-редактор  | Photopea (iframe)             |
| Перевод        | Google Translate Element      |

---

## 📂 Структура проекта

```
creatorworkspace/
├── index.html          # Главный дашборд
├── igdownload.html     # Загрузчик Instagram
├── ytdownload.html     # Загрузчик YouTube
├── bg.html             # Генератор фонов
├── removebg.html       # Удаление фона
├── sizer.html          # Изменение размера
├── materials.html      # Поиск материалов
├── photopea.html       # Photopea редактор
├── server.js           # Express сервер
├── package.json        # Зависимости
├── start_server.bat    # Быстрый запуск (Windows)
└── icon.ico            # Иконка приложения
```

---

## 🔑 API Ключи

Следующие API-ключи уже встроены для работы «из коробки»:
- **remove.bg** — для удаления фона

---

## 📄 Лицензия

Проект с открытым исходным кодом. Доступен для личного и коммерческого использования.

---

## 🤝 Вклад

Pull Request'ы приветствуются! Форкайте и улучшайте инструментарий.

---

## 📬 Контакты

Создано **Исломом** ([@itisislom](https://github.com/itisislom))  
Идеально подходит для стримеров, YouTube-блогеров, TikTok-мейкеров, Instagram-креаторов и цифровых художников.

</div>
