# AI File Organizer - Frontend 🎨

The frontend is a modern, responsive web application built with **React**, **TypeScript**, and **Vite**. It provides an intuitive interface for users to select folders and manage their file organization process.

## ✨ UI Components

The application is built using a component-based architecture:

### 1. `Dashboard` (`pages/Dashboard.tsx`)

- **Role**: The main orchestrator of the application.
- **Logic**: Manages the flow between folder selection, scanning preview, and final execution. It handles loading states and error displays.

### 2. `FolderPicker` (`components/FolderPicker.tsx`)

- **Role**: A specialized input for selecting local directory paths.
- **Feature**: Provides a clean interface for users to paste or select the path they want to organize.

### 3. `PreviewTable` (`components/PreviewTable.tsx`)

- **Role**: Displays the results of the AI classification.
- **Feature**: Shows a detailed list of files, their detected categories, and sizes before any movement occurs.

### 4. `SummaryCard` (`components/SummaryCard.tsx`)

- **Role**: Provides a statistical overview of the scan.
- **Feature**: Visualizes how many files fall into each category (Documents, Images, etc.) using icons and counts.

## 🔗 State Management & API

### `useOrganizer` Hook

- **Function**: A custom hook that encapsulates all communication with the backend API.
- **States**:
  - `loading`: Tracks if an AI scan or file move is in progress.
  - `error`: Captures and displays any API or network errors.
  - `result`: Stores the `OrganizeResponse` from the backend.
- **Methods**:
  - `organize(path, dryRun)`: Triggers the backend organization process.

## 📋 Requirements

- **Node.js**: v18.x or higher.
- **Vite**: Used as the build tool and dev server.
- **Lucide React**: For beautiful, consistent iconography.

## ⚙️ Installation & Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

---

Designed for a seamless and beautiful user experience.
