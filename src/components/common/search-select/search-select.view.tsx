"use client";

import {
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ChevronsUpDown, Check, Search, Loader2 } from "lucide-react";

import { Input } from "@/components/ui/input";

import { cn } from "@/lib/utils";

import type { SearchSelectProps } from "@/components/common/search-select/search-select.types";

export const SearchSelect = <TItem, TValueKey extends keyof TItem>({
  data,
  value,
  onChange,
  config,
  placeholder = "یک گزینه انتخاب کنید",
  emptyState = "نتیجه‌ای یافت نشد",
  searchPlaceholder = "جستجو...",
  label,
  disabled = false,
  className,
  isLoading = false,
  loadingText = "در حال بارگذاری...",
  renderDisplayValue,
  renderOption,
}: SearchSelectProps<TItem, TValueKey>) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedItem = useMemo(
    () => data.find((item) => item[config.valueField] === value) ?? null,
    [data, value, config.valueField]
  );

  const toTextValue = useCallback((value: unknown): string | null => {
    if (value === null || value === undefined || value === "") {
      return null;
    }

    if (
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean" ||
      typeof value === "bigint"
    ) {
      return String(value);
    }

    return null;
  }, []);

  const toRenderableContent = useCallback(
    (value: unknown): ReactNode | null => {
      if (value === null || value === undefined || value === "") {
        return null;
      }

      const textValue = toTextValue(value);
      if (textValue !== null) {
        return textValue;
      }

      return value as ReactNode;
    },
    [toTextValue]
  );

  const getDefaultLabel = useCallback(
    (item: TItem): ReactNode | null => {
      if (config.getOptionLabel) {
        return config.getOptionLabel(item);
      }

      return toRenderableContent(item[config.valueField]);
    },
    [config, toRenderableContent]
  );

  const defaultDisplayValue = useMemo(() => {
    if (!selectedItem) return placeholder;

    const label = getDefaultLabel(selectedItem);
    if (
      label === null ||
      label === undefined ||
      (typeof label === "string" && label.trim() === "")
    ) {
      return placeholder;
    }

    return label;
  }, [selectedItem, getDefaultLabel, placeholder]);

  const displayRenderer = renderDisplayValue ?? config.renderDisplayValue;
  const optionRenderer = renderOption ?? config.renderOption;

  const triggerValue = useMemo(() => {
    if (displayRenderer) {
      return displayRenderer({
        selectedItem,
        placeholder,
        defaultDisplayValue,
        config,
      });
    }

    return defaultDisplayValue;
  }, [selectedItem, placeholder, defaultDisplayValue, displayRenderer, config]);

  const filteredData = useMemo(() => {
    if (!query.trim()) {
      return data;
    }

    const normalizedQuery = query.trim().toLowerCase();

    return data.filter((item) =>
      config.searchFields.some((field) => {
        const fieldValue = item[field];
        if (fieldValue === null || fieldValue === undefined) {
          return false;
        }
        return String(fieldValue).toLowerCase().includes(normalizedQuery);
      })
    );
  }, [data, query, config.searchFields]);

  const closeDropdown = useCallback(() => {
    setOpen(false);
    setQuery("");
  }, []);

  const handleOutsideClick = useCallback(
    (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        closeDropdown();
      }
    },
    [closeDropdown]
  );

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [handleOutsideClick]);

  const handleSelect = useCallback(
    (item: TItem) => {
      const nextValue = item[config.valueField];
      onChange?.(nextValue, item);
      closeDropdown();
    },
    [config.valueField, onChange, closeDropdown]
  );

  return (
    <div ref={containerRef} className={cn("space-y-2 relative", className)}>
      {label && (
        <span className="text-sm font-medium text-foreground">{label}</span>
      )}

      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          if (disabled) return;
          setOpen((prev) => {
            if (prev) {
              setQuery("");
            }
            return !prev;
          });
        }}
        className={cn(
          "w-full flex items-center justify-between gap-2 rounded-lg border bg-background px-3 py-2 text-right transition focus:outline-none focus-visible:ring-2 ring-ring ring-offset-2 ring-offset-background",
          disabled
            ? "cursor-not-allowed opacity-60"
            : "hover:border-primary/60",
          open && "border-primary"
        )}
      >
        <span
          className={cn(
            "truncate text-sm",
            selectedItem ? "text-foreground" : "text-muted-foreground"
          )}
        >
          {triggerValue}
        </span>
        <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
      </button>

      {open && (
        <div className="absolute z-50 mt-1 w-full rounded-lg border bg-card shadow-xl">
          <div className="p-3 border-b border-border/60">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={searchPlaceholder}
                className="pl-9 pr-3 h-10 text-right"
              />
            </div>
          </div>
          <div className="max-h-64 overflow-auto py-2">
            {isLoading ? (
              <div className="flex items-center justify-center gap-2 py-6 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                {loadingText}
              </div>
            ) : filteredData.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                {emptyState}
              </p>
            ) : (
              filteredData.map((item) => {
                const isSelected =
                  selectedItem?.[config.valueField] === item[config.valueField];

                const defaultOptionContent = (
                  <div className="flex w-full items-center justify-between gap-4">
                    <span className="text-sm text-foreground">
                      {getDefaultLabel(item) ?? placeholder}
                    </span>
                    {isSelected && (
                      <Check className="h-4 w-4 text-primary shrink-0" />
                    )}
                  </div>
                );

                const optionContent = optionRenderer
                  ? optionRenderer({
                      item,
                      isSelected,
                      defaultContent: defaultOptionContent,
                    })
                  : defaultOptionContent;

                return (
                  <button
                    key={String(item[config.valueField])}
                    type="button"
                    className={cn(
                      "w-full px-4 py-3 text-right transition hover:bg-muted/80 flex items-center justify-between gap-4",
                      isSelected && "bg-primary/10"
                    )}
                    onClick={() => handleSelect(item)}
                  >
                    {optionContent}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
