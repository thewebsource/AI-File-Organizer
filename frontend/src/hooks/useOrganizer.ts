import { useState } from "react";
import { organizeFiles } from "../api/organizer.api";
import type { OrganizeResponse } from "../api/organizer.api";

export const useOrganizer = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<OrganizeResponse | null>(null);

  const organize = async (directoryPath: string, dryRun: boolean = true) => {
    setLoading(true);
    setError(null);
    try {
      const data = await organizeFiles(directoryPath, dryRun);
      setResult(data);
    } catch (err: any) {
      setError(
        err.response?.data?.error || err.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return {
    organize,
    loading,
    error,
    result,
    setResult,
  };
};
