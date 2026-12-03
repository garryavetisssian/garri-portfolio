import type { SVGProps } from "react";

export type ViceIconName = "arrow" | "down" | "copy" | "check" | "warning" | "sun" | "moon" | "menu" | "close" | "spark" | "game" | "systems" | "ai";

export default function ViceIcon({ name, size = 20, ...props }: SVGProps<SVGSVGElement> & { name: ViceIconName; size?: number }) {
  const paths: Record<ViceIconName, React.ReactNode> = {
    arrow: <><path d="M5 19 19 5M8 5h11v11" /></>,
    down: <><path d="M12 4v15m-7-7 7 7 7-7" /></>,
    copy: <><rect x="8" y="8" width="11" height="11" rx="3" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>,
    check: <path d="m4 12 5 5L20 6" />,
    warning: <><path d="M12 3 2.8 19a1.6 1.6 0 0 0 1.4 2.4h15.6a1.6 1.6 0 0 0 1.4-2.4L12 3Z" /><path d="M12 9v5m0 4h.01" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
    moon: <path d="M20.5 13.1A8.5 8.5 0 0 1 10.9 3.5a8.5 8.5 0 1 0 9.6 9.6Z" />,
    menu: <><path d="M4 7h16M4 12h12M4 17h16" /><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" /></>,
    close: <path d="M5 5 19 19M19 5 5 19" />,
    spark: <><path d="m12 2 1.8 7.2L21 11l-7.2 1.8L12 20l-1.8-7.2L3 11l7.2-1.8L12 2Z" /><path d="m19 17 .5 1.5L21 19l-1.5.5L19 21l-.5-1.5L17 19l1.5-.5L19 17Z" /></>,
    game: <><path d="M7 8h10a4 4 0 0 1 3.9 3.2l1 5a2.5 2.5 0 0 1-4 2.4l-2.4-2H8.5l-2.4 2a2.5 2.5 0 0 1-4-2.4l1-5A4 4 0 0 1 7 8Z" /><path d="M6 12h5m-2.5-2.5v5M16 11h.01M19 13h.01" /></>,
    systems: <><rect x="3" y="4" width="18" height="16" rx="4" /><path d="M3 10h18M9 10v10m7-7h2m-2 4h2" /></>,
    ai: <><path d="M12 2 14 9l7 2-7 2-2 7-2-7-7-2 7-2 2-7Z" /><path d="m19 17 1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z" /></>,
  };
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>{paths[name]}</svg>;
}
