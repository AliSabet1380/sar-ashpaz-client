import type { ReactNode } from "react";

export interface DropZoneProps {
  /** The current file value */
  value?: File | null;
  /** Callback when file is selected */
  onChange?: (file: File | null) => void;
  /** Preview URL for the image (optional, will be generated if not provided) */
  preview?: string | null;
  /** Accept file types (e.g., "image/*", "image/jpeg,image/png") */
  accept?: string;
  /** Maximum file size in bytes */
  maxSize?: number;
  /** Label text */
  label?: string;
  /** Helper text shown below the label */
  helperText?: string;
  /** Whether the drop zone is disabled */
  disabled?: boolean;
  /** Custom className for the drop zone container */
  className?: string;
  /** Custom preview height */
  previewHeight?: string;
  /** Whether to show remove button */
  showRemove?: boolean;
  /** Custom icon component */
  icon?: ReactNode;
  /** Custom empty state content */
  emptyContent?: ReactNode;
}
