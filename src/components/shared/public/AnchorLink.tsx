"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

/**
 * A link that also works when it points at a section of the page already
 * shown.
 *
 * next/link treats a hash on the current route as the same navigation and
 * does nothing, so every "/#section" item in the header moved nothing when
 * clicked, although opening the same address directly worked. Here the
 * scroll is performed explicitly in that one case, and the address bar is
 * updated to match, so the link can still be copied or bookmarked.
 *
 * Everything else — a different route, a modified click, a middle click —
 * is left to next/link.
 */
export function AnchorLink({
  href,
  onClick,
  ...props
}: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [path, hash] = href.split("#");
  const target = path === "" ? pathname : path;
  const samePage = Boolean(hash) && target === pathname;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);

    if (!hash || event.defaultPrevented) return;
    // Leave modified clicks alone: they mean "open elsewhere".
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();

    if (samePage) {
      document.getElementById(hash)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      // Keep the address honest, without the jump a hash change would cause.
      window.history.replaceState(null, "", `#${hash}`);
      return;
    }

    // Another route: navigate there, then scroll once the section exists.
    // The router resolves before the new page has painted, so the target is
    // waited for rather than assumed.
    router.push(target || "/");
    waitForSection(hash);
  }

  return <Link href={href} onClick={handleClick} {...props} />;
}

/**
 * Scrolls to a section once it appears.
 *
 * router.push resolves before the destination has rendered, so the element
 * is not there yet at that moment. Polls briefly and gives up rather than
 * waiting forever, in case the section does not exist on that page.
 */
function waitForSection(id: string, attempts = 40) {
  const tick = (remaining: number) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (remaining > 0) {
      window.setTimeout(() => tick(remaining - 1), 50);
    }
  };

  tick(attempts);
}
