"use client";

import { RotateCcw, Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ListParams } from "@/lib/api/types";
import { cn } from "@/lib/utils";

export type FilterOption = { value: string; label: string };

export type FilterField = {
  /** Filter key sent to the API as `filter[key]`. */
  key: string;
  label: string;
  options: readonly FilterOption[];
  /** Label for the "no filter" choice; defaults to "Tous". */
  allLabel?: string;
};

const ALL_VALUE = "__all__";

/**
 * Search + filter row above a DataTable. Writes through to the URL via the
 * caller's `onChange`, so filters survive refresh and can be shared.
 */
export function FilterBar({
  params,
  onChange,
  onReset,
  fields = [],
  searchPlaceholder,
  className,
  children,
}: {
  params: ListParams;
  onChange: (next: Partial<ListParams>) => void;
  onReset?: () => void;
  fields?: readonly FilterField[];
  searchPlaceholder?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const t = useTranslations();

  /**
   * The input is uncontrolled between keystrokes and debounced, so typing does
   * not push one history entry per character. `key` re-mounts it when the URL
   * search value changes from elsewhere (reset, back button), which keeps the
   * two in step without syncing state inside an effect.
   */
  const urlSearch = params.search ?? "";
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  useEffect(() => () => clearTimeout(debounceRef.current), []);

  const handleSearchChange = (value: string) => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(
      () => onChange({ search: value || undefined }),
      350,
    );
  };

  const hasActiveFilters =
    Boolean(params.search) ||
    Object.values(params.filter ?? {}).some((v) => v !== undefined && v !== "");

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-3 rounded-xl border border-border-subtle bg-surface p-3",
        className,
      )}
    >
      <div className="relative w-full min-w-0 sm:w-auto sm:min-w-56 sm:flex-1">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          key={urlSearch}
          defaultValue={urlSearch}
          onChange={(event) => handleSearchChange(event.target.value)}
          placeholder={searchPlaceholder ?? t("common.searchPlaceholder")}
          aria-label={t("common.search")}
          className="pl-9"
        />
      </div>

      {fields.map((field) => {
        const value = params.filter?.[field.key];
        return (
          <Select
            key={field.key}
            value={value ? String(value) : ALL_VALUE}
            onValueChange={(next) =>
              onChange({
                filter: {
                  ...params.filter,
                  [field.key]: next === ALL_VALUE ? undefined : next,
                },
              })
            }
          >
            <SelectTrigger
              aria-label={field.label}
              className="w-full min-w-0 flex-none sm:w-auto sm:min-w-40"
            >
              <SelectValue placeholder={field.label} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_VALUE}>
                {field.allLabel ?? `${field.label} : ${t("common.all")}`}
              </SelectItem>
              {field.options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      })}

      {children}

      {hasActiveFilters && onReset ? (
        <Button variant="ghost" size="sm" onClick={onReset}>
          <RotateCcw aria-hidden="true" />
          {t("common.resetFilters")}
        </Button>
      ) : null}
    </div>
  );
}
