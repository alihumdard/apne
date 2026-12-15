import { cn } from "@/lib/utils";

/**
 * A name over the identifier that belongs to it, as the first column of
 * every list of people, employers and files.
 *
 * The three tables wrote this out separately and had begun to drift. The
 * identifier is monospaced because it is read character by character
 * when someone checks it against a card or a form, and it is quieter
 * than the name so a column of them does not compete with it.
 */
export function NameCell({
  name,
  reference,
  className,
}: {
  name: string;
  reference?: string | null;
  className?: string;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <p className="truncate text-sm font-semibold text-primary-dark">{name}</p>
      {reference ? (
        <p className="truncate font-mono text-[0.68rem] leading-4 text-muted-foreground/80">
          {reference}
        </p>
      ) : null}
    </div>
  );
}
