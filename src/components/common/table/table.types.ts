import type { LucideIcon } from "lucide-react";
import type { ColumnDef, SortingState, OnChangeFn } from "@tanstack/react-table";

export interface TableConfig<TData> {
  columns: ColumnDef<TData>[];
  emptyState?: {
    icon: LucideIcon;
    title: string;
    description: string;
  };
  pagination?: {
    pageSize?: number;
    showPagination?: boolean;
  };
  onRowClick?: (row: TData) => void;
  enableRowClick?: boolean;
  search?: {
    placeholder: string;
    field: keyof TData | (keyof TData)[];
  };
}

export interface DataTableProps<TData> {
  data: TData[];
  isLoading?: boolean;
  config: TableConfig<TData>;
  sorting?: SortingState;
  onSortingChange?: OnChangeFn<SortingState>;
}
