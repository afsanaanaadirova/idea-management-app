import { FileDataType, Props } from "./multipleFileUpload.type";
import React, { useRef, useState, useCallback, useEffect } from "react";
import {
  type FieldValues,
  type UseFormReturn,
  useFormContext,
} from "react-hook-form";
import { toastify } from "../Toast";

export const MultipleFileUploadVM = ({ onChange, name }: Props) => {
  const methods: UseFormReturn<FieldValues, any, undefined> = useFormContext();
  const hasMethods = !!(methods && methods.formState);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const files: FileDataType[] = methods.watch(name) || [];

  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const simulateUpload = (id: string) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;

      const currentFiles: FileDataType[] = methods.getValues(name) || [];
      const updated = currentFiles.map((f) =>
        f.id === id ? { ...f, progress, isLoading: progress < 100 } : f,
      );

      methods.setValue(name, updated);

      if (progress >= 100) {
        clearInterval(interval);
      }
    }, 200);
  };

  const MAX_TOTAL_SIZE = 20 * 1024 * 1024;
  const addFiles = useCallback(
    (list: FileList | null) => {
      if (!list) return;

      const currentFiles: FileDataType[] = methods.getValues(name) || [];
      const totalFiles = currentFiles.length + list.length;

      if (totalFiles > 5) {
        toastify.error("5-dən artıq sənəd yükləmək olmaz",900);
        return;
      } else {
        setError(null);
      }
      const totalSize =
        currentFiles.reduce((sum, f) => sum + f.size, 0) +
        Array.from(list).reduce((sum, f) => sum + f.size, 0);

      if (totalSize > MAX_TOTAL_SIZE) {
        toastify.error("Bütün faylların cəmi 20 MB-dan artıq ola bilməz",900);
        return;
      }
      const mapped = Array.from(list).map((file) => {
        const id = `${Date.now()}-${Math.random()}`;
        const obj: FileDataType = {
          id,
          file,
          name: file.name,
          size: file.size,
          type: file.type,
          url: URL.createObjectURL(file),
          isLoading: true,
          progress: 0,
        };

        simulateUpload(id);
        return obj;
      });

      const updated = [...currentFiles, ...mapped];

      methods.setValue(name, updated, { shouldValidate: true });
      onChange?.(updated);
    },
    [methods, name, onChange, MAX_TOTAL_SIZE],
  );

  const removeFile = useCallback(
    (id: string) => {
      const currentFiles: FileDataType[] = methods.getValues(name) || [];
      const item = currentFiles.find((f) => f.id === id);

      if (item?.url) URL.revokeObjectURL(item.url);

      const updated = currentFiles.filter((f) => f.id !== id);

      methods.setValue(name, updated, { shouldValidate: true });
      onChange?.(updated);
      if (updated.length <= 5) {
        setError(null);
      }
    },

    [methods, name, onChange],
  );

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    if (e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
    }
  };

  const handleFilesChange = (filesList: FileList | null) => {
    if (!filesList) return;
    addFiles(filesList);
    methods.trigger(name);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };
  const previewFile = (url: string) => window.open(url, "_blank");

  useEffect(() => {
    return () => {
      files.forEach((f) => {
        if (f.url) URL.revokeObjectURL(f.url);
      });
    };
  }, []);

  return {
    files,
    error,
    addFiles,
    removeFile,
    previewFile,
    handleDrop,
    handleFilesChange,
    isDragging,
    hasMethods,
    methods,
    setIsDragging,
    inputRef,
  };
};
