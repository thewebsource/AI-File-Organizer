# AI File Organizer 📂✨

AI File Organizer is a smart, automated tool designed to help you manage your cluttered directories with ease. Using a combination of **OpenAI's GPT-4o-mini** and pattern-based rules, it intelligently classifies your files into organized categories (Documents, Images, Videos, Code, etc.) and moves them into dedicated subfolders.

## 🚀 Key Features

- **Smart Classification**: Uses AI to understand file content and context beyond just extensions.
- **Recursive Scanning**: Deep scans directories to find and organize every file.
- **Safety First**: Includes a **Dry Run** mode to preview changes before they happen. No files are ever overwritten.
- **Modern UI**: A sleek, responsive dashboard built with React and Vite.
- **Rule-Based Speed**: Fast classification for common file types using pre-defined rules.

## 📁 Project Structure

```text
ai-file-organizer/
├── backend/          # Node.js + Express + TypeScript API
│   ├── src/
│   │   ├── services/ # Core logic (AI, Scanning, Organizing)
│   │   └── server.ts # API Entry point
├── frontend/         # React + Vite + TypeScript UI
│   ├── src/
│   │   ├── components/ # Reusable UI elements
│   │   └── pages/      # Main Dashboard view
└── readme.MD         # This file
```

## 🛠️ Quick Start

### Prerequisites

- **Node.js** (v18 or higher)
- **OpenAI API Key** (for AI-powered classification)

### Setup

1. **Backend Setup**:

   ```bash
   cd backend
   npm install
   # Create .env and add your OPENAI_API_KEY
   npm run dev
   ```

2. **Frontend Setup**:

   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

3. **Open your browser** at `http://localhost:5173`.

## 📖 Detailed Documentation

- [Backend README] - Deep dive into services and API.
- [Frontend README] - UI components and state management.

---

Built with ❤️ for a cleaner digital life.
