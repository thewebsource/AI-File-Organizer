import path from "path";
import fs from "fs-extra";

export class Validator {
  static async validateDirectory(directoryPath: string): Promise<boolean> {
    if (!directoryPath) return false;

    try {
      const absolutePath = path.resolve(directoryPath);
      const stats = await fs.stat(absolutePath);

      // Ensure it's a directory and exists
      if (!stats.isDirectory()) return false;

      // Prevent directory traversal (basic check)
      if (absolutePath.includes("..")) return false;

      return true;
    } catch (error) {
      return false;
    }
  }
}
