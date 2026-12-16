import { cn } from "@/lib/utils";

/**
 * The name in the first column of a list of people, employers or files.
 *
 * The identifier that belongs to it used to sit underneath, but an ANPE
 * reference is nineteen characters and came out wider than the name
 * however small it was set — and the eye reads width before size, so
 * the reference led and the name read as its caption. It has a column
 * of its own now: see ReferenceCell.
 */
export function NameCell({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "min-w-0 truncate text-sm font-semibold text-primary-dark",
        className,
      )}
    >
      {name}
    </p>
  );
}

/**
 * An ANPE reference, in the column beside the name.
 *
 * Monospaced, because this is read and compared character by character
 * against a card or a form — which is the same reason it cannot share a
 * cell with the name.
 *
 * REFERENCE_COLUMN is the width its column wants: these are fixed-length
 * strings, and left to the table's own sharing the column took twice
 * what the text needs and opened a gap beside it.
 */
export const REFERENCE_COLUMN = "w-48";

export function ReferenceCell({
  reference,
  className,
}: {
  reference?: string | null;
  className?: string;
}) {
  if (!reference) {
    return <span className="text-sm text-muted-foreground/50">—</span>;
  }

  return (
    <span
      className={cn(
        "font-mono text-xs whitespace-nowrap text-muted-foreground",
        className,
      )}
    >
      {reference}
    </span>
  );
}
