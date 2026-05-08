import fs from "fs-extra";
import path from "path";
import { ClassifiedFile, OrganizeResponse } from "../types/file.types";
import { Category, CATEGORIES } from "../constants/categories";

export class OrganizerService {
  async organize(directoryPath: string,files: ClassifiedFile[],dryRun: boolean = true): Promise<OrganizeResponse> {
    const response: OrganizeResponse = {
      totalScanned: files.length,
      categories: CATEGORIES.reduce(
        (acc, cat) => ({ ...acc, [cat]: 0 }),
        {} as Record<Category, number>
      ),
      skipped: 0,
      errors: [],
      preview: files,
    };

    if (dryRun) {
      files.forEach((file) => {
        response.categories[file.category]++;
      });
      return response;
    }

    for (const file of files) {
      try {
        const categoryDir = path.join(directoryPath, file.category);
        await fs.ensureDir(categoryDir);

        const destPath = path.join(categoryDir, file.name);

        // Safety: Never overwrite files
        if (await fs.pathExists(destPath)) {
          response.skipped++;
          response.errors.push(`File already exists: ${file.name}`);
          continue;
        }

        await fs.move(file.path, destPath);
        response.categories[file.category]++;
      } catch (error: any) {
        response.errors.push(`Error moving ${file.name}: ${error.message}`);
      }
    }

    return response;
  }
}
