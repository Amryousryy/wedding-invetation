"use client";

import { useCallback, useState, type ChangeEvent, type DragEvent } from "react";

interface UploadProps {
  label?: string;
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  onUpload: (files: File[]) => void;
  preview?: string | string[];
  error?: string;
}

export function Upload({
  label,
  accept = "image/*",
  multiple = false,
  maxSize = 5,
  onUpload,
  preview,
  error,
}: UploadProps) {
  const [dragging, setDragging] = useState(false);

  const handleDrag = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragging(true);
    } else {
      setDragging(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragging(false);
      const files = Array.from(e.dataTransfer.files);
      const validFiles = files.filter((f) => {
        const ext = f.name.split(".").pop()?.toLowerCase();
        return ["jpg", "jpeg", "png", "webp", "gif"].includes(ext || "");
      });
      if (validFiles.length > 0) onUpload(validFiles);
    },
    [onUpload]
  );

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []);
      if (files.length > 0) onUpload(files);
    },
    [onUpload]
  );

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-foreground">{label}</label>
      )}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-xl transition-all duration-200 cursor-pointer ${
          dragging
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary/50 hover:bg-surface"
        }`}
      >
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleChange}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
        <svg
          className="w-8 h-8 text-muted mb-2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <p className="text-sm text-muted">
          {dragging
            ? "Drop files here"
            : "Drag & drop or click to browse"}
        </p>
        <p className="text-xs text-muted/60 mt-1">
          Max {maxSize}MB per file
        </p>
      </div>
      {preview && (
        <div className="flex gap-2 mt-2 flex-wrap">
          {Array.isArray(preview)
            ? preview.map((url, i) => (
                <img
                  key={i}
                  src={url}
                  alt={`Preview ${i}`}
                  className="w-16 h-16 object-cover rounded-lg border border-border"
                />
              ))
            : typeof preview === "string" && (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-20 h-20 object-cover rounded-lg border border-border"
                />
              )}
        </div>
      )}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
