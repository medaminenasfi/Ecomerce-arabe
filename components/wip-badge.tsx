"use client";

import { useEffect, useRef, useState } from "react";
import { Construction, X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Floating "work in progress" badge shown on every page.
 * Collapsed: a small pill. Click: a short note explaining what is still a demo.
 */
export function WipBadge() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={ref} className="fixed bottom-4 end-4 z-40 flex flex-col items-end gap-2 print:hidden">
      {open && (
        <div
          id="wip-note"
          role="dialog"
          aria-label="حالة المشروع"
          className="animate-pop-in w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-amber-300/70 bg-background/95 p-4 text-sm shadow-xl backdrop-blur"
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="font-bold text-foreground">المشروع قيد التطوير</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="إغلاق"
              className="rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="leading-relaxed text-muted-foreground">
            هذه نسخة تجريبية للواجهة فقط. الدفع وإرسال الرسائل والمفضلة غير مفعّلة بعد، والمنتجات للعرض فقط.
          </p>
          <p dir="ltr" className="mt-2 text-start text-xs text-muted-foreground/80">
            Front-end demo · work in progress — no real orders or payments.
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="wip-note"
        className={cn(
          "group flex items-center gap-2 rounded-full border border-amber-300/80 bg-amber-50/95 px-3 py-1.5 text-xs font-bold text-amber-900 shadow-lg backdrop-blur transition-all duration-300",
          "hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500",
        )}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
        </span>
        <Construction className="h-3.5 w-3.5" aria-hidden="true" />
        <span>قيد التطوير</span>
        <span className="hidden font-medium text-amber-800/80 sm:inline" dir="ltr">
          · Work in progress
        </span>
      </button>
    </div>
  );
}
