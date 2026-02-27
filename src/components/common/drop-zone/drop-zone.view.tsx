"use client";

import Image from "next/image";
import { X, Image as ImageIcon } from "lucide-react";
import { useState, useCallback, useRef, useEffect } from "react";

import { cn } from "@/lib/utils";

import type { DropZoneProps } from "@/components/common/drop-zone/drop-zone.types";

export const DropZone = ({
  value,
  onChange,
  preview: externalPreview,
  accept = "image/jpeg,image/png,image/webp",
  maxSize,
  label,
  helperText,
  disabled = false,
  className,
  previewHeight = "h-32 sm:h-40 lg:h-44",
  showRemove = true,
  icon,
  emptyContent,
}: DropZoneProps) => {
  const [dragActive, setDragActive] = useState(false);
  const [internalPreview, setInternalPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previewGenerationRef = useRef<string | null>(null);

  // Generate preview URL from file
  const generatePreview = useCallback((file: File) => {
    return new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(reader.result as string);
      };
      reader.readAsDataURL(file);
    });
  }, []);

  // Use external preview if provided, otherwise use internal preview
  const preview = externalPreview ?? internalPreview;

  // Generate preview when value changes (only for external value changes)
  useEffect(() => {
    // Skip if external preview is provided or no value
    if (externalPreview || !value) {
      if (previewGenerationRef.current !== null) {
        previewGenerationRef.current = null;
        // Clear preview asynchronously to avoid synchronous setState
        Promise.resolve().then(() => {
          setInternalPreview(null);
        });
      }
      return;
    }

    // Skip if we already generated preview for this file
    const fileKey = `${value.name}-${value.size}-${value.lastModified}`;
    if (previewGenerationRef.current === fileKey) {
      return;
    }

    previewGenerationRef.current = fileKey;
    let isMounted = true;

    generatePreview(value).then((previewUrl) => {
      if (isMounted) {
        setInternalPreview(previewUrl);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [value, externalPreview, generatePreview]);

  const handleFileSelect = useCallback(
    async (file: File) => {
      if (disabled) return;

      // Check file type
      if (
        accept &&
        !accept
          .split(",")
          .some((type) => file.type.match(type.trim().replace("*", ".*")))
      ) {
        return;
      }

      // Check file size if maxSize is provided
      if (maxSize && file.size > maxSize) {
        return;
      }

      // Generate preview immediately for better UX
      if (!externalPreview) {
        const previewUrl = await generatePreview(file);
        setInternalPreview(previewUrl);
        previewGenerationRef.current = `${file.name}-${file.size}-${file.lastModified}`;
      }

      if (onChange) {
        onChange(file);
      }
    },
    [onChange, accept, maxSize, disabled, externalPreview, generatePreview]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragActive(false);
      const file = e.dataTransfer.files[0];
      if (file) {
        handleFileSelect(file);
      }
    },
    [handleFileSelect]
  );

  const handleDragOver = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      if (!disabled) {
        setDragActive(true);
      }
    },
    [disabled]
  );

  const handleDragLeave = useCallback(() => {
    setDragActive(false);
  }, []);

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFileSelect(file);
      }
    },
    [handleFileSelect]
  );

  const handleRemove = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (onChange) {
        onChange(null);
      }
      if (inputRef.current) {
        inputRef.current.value = "";
      }
      setInternalPreview(null);
    },
    [onChange]
  );

  const handleClick = useCallback(() => {
    if (!disabled) {
      inputRef.current?.click();
    }
  }, [disabled]);

  const defaultEmptyContent = (
    <div className="p-8 sm:p-10 text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-muted mb-3 group-hover:bg-muted-foreground/10 transition-colors">
        {icon || (
          <ImageIcon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
        )}
      </div>
      <p className="text-sm font-medium mb-1">کلیک کنید یا فایل را بکشید</p>
      {helperText && (
        <p className="text-xs text-muted-foreground">{helperText}</p>
      )}
    </div>
  );

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <label className="text-sm font-medium text-foreground">{label}</label>
      )}
      <div
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={cn(
          "relative border-2 border-dashed rounded-xl transition-all duration-200 bg-muted/30",
          disabled
            ? "cursor-not-allowed opacity-50"
            : "cursor-pointer group hover:border-primary/50 hover:bg-muted/50 hover:shadow-md",
          dragActive
            ? "border-primary bg-primary/10 scale-[1.01] shadow-lg shadow-primary/10"
            : "border-border",
          preview && "border-solid border-primary/30 bg-background"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleFileInput}
          disabled={disabled}
          className="hidden"
        />

        {preview ? (
          <div className="relative p-3 lg:p-4">
            <div
              className={cn(
                "relative w-full rounded-lg overflow-hidden bg-muted border border-border/50",
                previewHeight
              )}
            >
              <Image
                src={preview}
                alt="Preview"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            {showRemove && !disabled && (
              <button
                type="button"
                onClick={handleRemove}
                className="absolute top-4 right-4 p-1.5 bg-destructive text-destructive-foreground rounded-full hover:bg-destructive/90 transition-colors shadow-lg z-10"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        ) : (
          emptyContent || defaultEmptyContent
        )}
      </div>
    </div>
  );
};
