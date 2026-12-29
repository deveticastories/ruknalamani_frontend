import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { mainNav } from "@/data/navigation";

const HOME = "/";
const isNavHref = (href: string) => mainNav.some((link) => link.href === href);

/** Whether a link points to somewhere on the page that is open now. */
const isOnPage = (href: string) =>
  new URL(href, window.location.href).pathname === window.location.pathname;

/** The last nav link pressed. Null means "read it from the URL". */
let pressedHref: string | null = null;

const getPressedOrHash = () => pressedHref ?? window.location.hash;

function subscribe(onChange: () => void) {
  // Listening on the document covers every link: tabs, menu, logo and footer.
  const handleClick = (event: MouseEvent) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link = (event.target as Element).closest("a");
    const href = link?.getAttribute("href");
    if (!href) return;
    if (isNavHref(href)) pressedHref = href;
    // Other links only matter when they leave for a different page.
    else if (href.startsWith("/") && !isOnPage(href)) pressedHref = null;
    else return;
    onChange();
  };
  // Back and forward buttons.
  const handleHistory = () => {
    pressedHref = null;
    onChange();
  };

  document.addEventListener("click", handleClick, true);
  window.addEventListener("popstate", handleHistory);
  return () => {
    document.removeEventListener("click", handleClick, true);
    window.removeEventListener("popstate", handleHistory);
  };
}

/** Returns the href of the main nav link that should show the red line. */
export function useSelectedNav() {
  const pathname = usePathname();
  const current = useSyncExternalStore(subscribe, getPressedOrHash, () => "");
  let href = current;
  if (!current.startsWith("/")) {
    href = pathname === HOME ? HOME + current : pathname;
  }
  return isNavHref(href) ? href : HOME;
}
