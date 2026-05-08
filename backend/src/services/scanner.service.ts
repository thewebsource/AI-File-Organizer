import fs from "fs-extra";
import path from "path";
import { FileMetadata } from "../types/file.types";

export class ScannerService {
  private readonly IGNORE_DIRS = [
    "node_modules",
    ".git",
    "vendor",
    "dist",
    "build",
  ];
  private readonly IGNORE_FILES = [".DS_Store", "thumbs.db"];

  async scanDirectory(directoryPath: string): Promise<FileMetadata[]> {
    let files: FileMetadata[] = [];

    const items = await fs.readdir(directoryPath);

    for (const item of items) {
      const fullPath = path.join(directoryPath, item);
      const stats = await fs.stat(fullPath);

      if (stats.isDirectory()) {
        if (this.IGNORE_DIRS.includes(item)) continue;
        const subDirFiles = await this.scanDirectory(fullPath);
        files = files.concat(subDirFiles);
      } else if (stats.isFile()) {
        // Ignore hidden files and specific system files
        if (
          item.startsWith(".") ||
          this.IGNORE_FILES.includes(item.toLowerCase())
        )
          continue;

        files.push({
          name: item,
          extension: path.extname(item).toLowerCase(),
          path: fullPath,
          size: stats.size,
        });
      }
    }

    return files;
  }
}
