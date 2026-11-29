"use client";

import { FolderOpen, UploadCloud } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useRef, useState, type DragEvent } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Drag-and-drop upload area (S09, S15).
 *
 * No backend yet: the picked file names are reported to the caller so the
 * screen can show them optimistically. Nothing is transmitted.
 */
export function FileUpload({
  accept = ".pdf,.jpg,.jpeg,.png",
  maxSizeMb = 5,
  onFiles,
  className,
}: {
  accept?: string;
  maxSizeMb?: number;
  onFiles?: (files: File[]) => void;
  className?: string;
}) {
  const t = useTranslations("upload");
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setDragging] = useState(false);

  const handleFiles = (list: FileList | null) => {
    if (!list?.length) return;
    onFiles?.(Array.from(list));
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    handleFiles(event.dataTransfer.files);
  };

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 text-center transition-colors",
        isDragging
          ? "border-primary bg-primary-subtle"
          : "border-border bg-canvas",
        className,
      )}
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-primary-subtle text-primary">
        <UploadCloud className="size-6" aria-hidden="true" />
      </span>

      <div>
        <p className="font-bold text-primary-dark">{t("dropHere")}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {t("formats", { max: maxSizeMb })}
        </p>
      </div>

      {/* The input stays in the DOM for keyboard and screen-reader users; the
          button simply forwards the click. The label is visually hidden but
          gives the control its accessible name. */}
      <label htmlFor={inputId} className="sr-only">
        {t("browse")}
      </label>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        multiple
        className="sr-only"
        onChange={(event) => handleFiles(event.target.files)}
      />
      <Button
        type="button"
        variant="accent"
        onClick={() => inputRef.current?.click()}
      >
        <FolderOpen aria-hidden="true" />
        {t("browse")}
      </Button>
    </div>
  );
}
