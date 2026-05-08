import { Category } from "../constants/categories";

export interface FileMetadata {
  name: string;
  extension: string;
  path: string;
  size: number;
}

export interface ClassifiedFile extends FileMetadata {
  category: Category;
  reason: "rule" | "ai";
}

export interface OrganizeRequest {
  directoryPath: string;
  dryRun?: boolean;
}

export interface OrganizeResponse {
  totalScanned: number;
  categories: Record<Category, number>;
  skipped: number;
  errors: string[];
  preview: ClassifiedFile[];
}
