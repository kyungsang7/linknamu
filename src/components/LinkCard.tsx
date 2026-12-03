"use client";

import type { LinkItem } from "@/data/profile";

function recordClick(id: string) {
  const url = `/api/links/${encodeURIComponent(id)}/click`;
  // 페이지를 떠나도 요청이 전송되도록 sendBeacon 우선 사용
  if (typeof navigator !== "undefined" && navigator.sendBeacon?.(url)) return;
  fetch(url, { method: "POST", keepalive: true }).catch(() => {});
}

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => recordClick(link.id)}
      className="block rounded-[14px] border-2 border-line bg-card px-5 py-4 text-center text-[15px] font-semibold transition hover:-translate-y-0.5 hover:bg-foreground hover:text-background focus-visible:-translate-y-0.5 focus-visible:bg-foreground focus-visible:text-background focus-visible:outline-none"
    >
      {link.label}
    </a>
  );
}
