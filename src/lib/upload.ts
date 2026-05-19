"use client";

import { useState, useCallback } from "react";

interface UploadState {
  uploading: boolean;
  error: string | null;
}

interface UploadResult {
  url: string;
  publicId: string;
}

export function useUpload() {
  const [state, setState] = useState<UploadState>({
    uploading: false,
    error: null,
  });

  const uploadFile = useCallback(async (file: File): Promise<UploadResult | null> => {
    setState({ uploading: true, error: null });

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const json = await res.json();

      if (!json.success) {
        setState({ uploading: false, error: json.message || "Upload failed" });
        return null;
      }

      setState({ uploading: false, error: null });
      return { url: json.data.url, publicId: json.data.publicId };
    } catch {
      setState({ uploading: false, error: "Network error during upload" });
      return null;
    }
  }, []);

  const uploadMultiple = useCallback(
    async (files: File[]): Promise<UploadResult[]> => {
      const results: UploadResult[] = [];
      for (const file of files) {
        const result = await uploadFile(file);
        if (result) {
          results.push(result);
        }
      }
      return results;
    },
    [uploadFile]
  );

  return {
    ...state,
    uploadFile,
    uploadMultiple,
    reset: () => setState({ uploading: false, error: null }),
  };
}
