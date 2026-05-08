import { Category } from "../constants/categories";
import { FileMetadata } from "../types/file.types";

export class RuleClassifierService {
  private rules: Record<string, Category[]> = {
    ".pdf": ["Documents"],
    ".docx": ["Documents"],
    ".doc": ["Documents"],
    ".txt": ["Documents"],
    ".xlsx": ["Documents"],
    ".pptx": ["Documents"],
    ".jpg": ["Images"],
    ".jpeg": ["Images"],
    ".png": ["Images"],
    ".gif": ["Images"],
    ".svg": ["Images"],
    ".mp4": ["Videos"],
    ".mov": ["Videos"],
    ".avi": ["Videos"],
    ".mp3": ["Audio"],
    ".wav": ["Audio"],
    ".flac": ["Audio"],
    ".js": ["Code"],
    ".ts": ["Code"],
    ".py": ["Code"],
    ".html": ["Code"],
    ".css": ["Code"],
    ".json": ["Code"],
    ".zip": ["Archives"],
    ".rar": ["Archives"],
    ".7z": ["Archives"],
    ".tar": ["Archives"],
    ".gz": ["Archives"],
  };

  classify(file: FileMetadata): Category | null {
    const ext = file.extension.toLowerCase();

    // Check extension rules
    if (this.rules[ext]) {
      return this.rules[ext][0];
    }

    // Check filename patterns for Invoices and Reports
    const name = file.name.toLowerCase();
    if (name.includes("invoice") || name.includes("bill")) {
      return "Invoices";
    }
    if (name.includes("report") || name.includes("summary")) {
      return "Reports";
    }

    return null;
  }
}
