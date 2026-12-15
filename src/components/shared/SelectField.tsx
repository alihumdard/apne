"use client";

import { AlertCircle } from "lucide-react";
import { useId } from "react";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/** Select bound to react-hook-form through Controller (see CheckboxField). */
export function SelectField<
  TValues extends FieldValues,
  TName extends FieldPath<TValues>,
>({
  control,
  name,
  label,
  placeholder,
  options,
  error,
  required,
}: {
  control: Control<TValues>;
  name: TName;
  label: string;
  placeholder: string;
  options: readonly { value: string; label: string }[];
  error?: string;
  required?: boolean;
}) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} required={required}>
        {label}
      </Label>

      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Select
            // "" and not undefined while the field is empty: undefined
            // tells Radix the select is uncontrolled, so the first
            // choice switched it from uncontrolled to controlled and
            // React warned that the value could be dropped.
            value={field.value == null ? "" : String(field.value)}
            onValueChange={field.onChange}
          >
            <SelectTrigger
              id={id}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : undefined}
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-semibold text-status-danger"
        >
          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
