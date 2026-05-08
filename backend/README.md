# AI File Organizer - Backend 🧠

The backend is a robust Node.js service built with TypeScript and Express. It handles the heavy lifting of scanning directories, classifying files using AI and rules, and safely organizing them.

## 🛠️ Core Services

The logic is modularized into several key services located in `src/services/`:

### 1. `ScannerService`

- **Function**: Recursively scans a given directory path.
- **Features**:
  - Automatically ignores system and dependency folders (e.g., `node_modules`, `.git`, `dist`).
  - Filters out hidden files (e.g., `.DS_Store`).
  - Collects metadata like file name, extension, full path, and size.

### 2. `AIClassifierService`

- **Function**: Uses OpenAI's `gpt-4o-mini` to classify files.
- **Logic**: Sends the filename and extension to the AI to determine the best category based on context.
- **Categories**: Documents, Images, Videos, Audio, Code, Archives, Invoices, Reports, Others.

### 3. `RuleClassifierService`

- **Function**: Provides instant classification based on file extensions and naming patterns.
- **Logic**:
  - Maps extensions like `.pdf` to `Documents`, `.jpg` to `Images`, etc.
  - Detects keywords like "invoice" or "report" in filenames for specialized categorization.

### 4. `OrganizerService`

- **Function**: Executes the physical movement of files.
- **Safety Features**:
  - **Dry Run**: Returns a preview of where files _would_ go without moving them.
  - **No Overwrite**: Checks if a file already exists in the destination to prevent data loss.
  - **Auto-Directory Creation**: Ensures category folders exist before moving files.

## 🚀 API Endpoints

### `POST /api/organize`

Scans and organizes a directory.

- **Body**:
  ```json
  {
    "path": "C:/Users/Example/Downloads",
    "dryRun": true
  }
  ```
- **Response**: Returns a summary of scanned files, category counts, and a preview list.

## 📋 Requirements

- **Node.js**: v18.x or higher.
- **OpenAI API Key**: Required for the `AIClassifierService`.
- **Environment Variables**: Create a `.env` file in the `backend` root:
  ```env
  PORT=3000
  OPENAI_API_KEY=your_api_key_here
  ```

## ⚙️ Installation & Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start in development mode (with nodemon):
   ```bash
   npm run dev
   ```
---

Built with TypeScript for type-safe file management.
