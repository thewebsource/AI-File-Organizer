import axios from "axios";

const API_URL = "http://localhost:5000/api";

export interface FileMetadata {
  name: string;
  extension: string;
  path: string;
  size: number;
}

export interface ClassifiedFile extends FileMetadata {
  category: string;
  reason: "rule" | "ai";
}

export interface OrganizeResponse {
  totalScanned: number;
  categories: Record<string, number>;
  skipped: number;
  errors: string[];
  preview: ClassifiedFile[];
}

export const organizeFiles = async (
  directoryPath: string,
  dryRun: boolean = true
): Promise<OrganizeResponse> => {
  const response = await axios.post(`${API_URL}/organize`, {
    directoryPath,
    dryRun,
  });
  return response.data;
};
