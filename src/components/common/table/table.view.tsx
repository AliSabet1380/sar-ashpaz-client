"use client";

import { useState, useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  type SortingState,
  type OnChangeFn,
} from "@tanstack/react-table";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";

import type { DataTableProps } from "@/components/common/table/table.types";

export const DataTable = <TData,>({
  data,
  isLoading = false,
  config,
  sorting: controlledSorting,
  onSortingChange,
}: DataTableProps<TData>) => {
  const [internalSorting, setInternalSorting] = useState<SortingState>([]);
  const [searchValue, setSearchValue] = useState("");
  const [isMounted] = useState(() => typeof window !== "undefined");

  const sorting = controlledSorting ?? internalSorting;

  const handleSortingChange: OnChangeFn<SortingState> = (updaterOrValue) => {
    if (onSortingChange) {
      onSortingChange(updaterOrValue);
    } else {
      setInternalSorting((prev) => {
        if (typeof updaterOrValue === "function") {
          return updaterOrValue(prev);
        }
        return updaterOrValue;
      });
    }
  };

  const {
    columns,
    emptyState,
    pagination = { pageSize: 10, showPagination: true },
    onRowClick,
    enableRowClick = true,
    search,
  } = config;

  // Filter data based on search
  const filteredData = useMemo(() => {
    if (!search || !searchValue) {
      return data;
    }

    const searchLower = searchValue.toLowerCase();
    const fields = Array.isArray(search.field) ? search.field : [search.field];

    return data.filter((item) => {
      return fields.some((field) => {
        const fieldValue = item[field];
        if (fieldValue === null || fieldValue === undefined) {
          return false;
        }
        return String(fieldValue).toLowerCase().includes(searchLower);
      });
    });
  }, [data, searchValue, search]);

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: filteredData || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onSortingChange: handleSortingChange,
    state: {
      sorting,
    },
    initialState: {
      pagination: {
        pageSize: pagination.pageSize ?? 10,
      },
    },
  });

  const EmptyStateIcon = emptyState?.icon;

  return (
    <div className="rounded-lg border bg-card">
      {search && (
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder={search.placeholder}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="pr-9"
            />
          </div>
        </div>
      )}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="text-right">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {!isMounted || isLoading ? (
              [...Array(5)].map((_, i) => (
                <TableRow key={`skeleton-${i}`}>
                  {columns.map((_, colIndex) => (
                    <TableCell key={`skeleton-cell-${i}-${colIndex}`}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className={
                    enableRowClick && onRowClick
                      ? "hover:bg-muted/50 cursor-pointer"
                      : ""
                  }
                  onClick={() => {
                    if (enableRowClick && onRowClick) {
                      onRowClick(row.original);
                    }
                  }}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  <div className="flex flex-col items-center justify-center gap-2">
                    {EmptyStateIcon && (
                      <EmptyStateIcon className="w-12 h-12 text-muted-foreground opacity-50" />
                    )}
                    <p className="text-lg font-medium text-foreground">
                      {emptyState?.title || "داده‌ای یافت نشد"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {emptyState?.description ||
                        "در حال حاضر هیچ داده‌ای در سیستم ثبت نشده است."}
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {isMounted &&
        !isLoading &&
        data.length > 0 &&
        pagination.showPagination && (
          <div className="flex items-center justify-between px-4 py-3 border-t">
            <div className="flex items-center gap-2">
              <p className="text-sm text-muted-foreground">
                صفحه {table.getState().pagination.pageIndex + 1} از{" "}
                {table.getPageCount()}
              </p>
              <p className="text-sm text-muted-foreground">
                ({table.getFilteredRowModel().rows.length} مورد)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                <ChevronRight className="w-4 h-4" />
                قبلی
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                بعدی
                <ChevronLeft className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
    </div>
  );
};
