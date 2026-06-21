import type { ReactNode } from "react";

import { SKMKJ } from "@/components/guide/mock-theme";
import { cn } from "@/lib/utils";

type MiniWindowProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

export function MiniWindow({ title, children, className }: MiniWindowProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border shadow-[0_20px_50px_rgba(28,33,48,0.14)]",
        className,
      )}
      style={{ borderColor: SKMKJ.line, background: SKMKJ.card }}
    >
      <div
        className="flex items-center gap-2 border-b px-3 py-2"
        style={{ borderColor: SKMKJ.line, background: "rgba(255,255,255,0.75)" }}
      >
        <div className="flex gap-1">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div
          className="min-w-0 flex-1 truncate rounded-md px-2 py-0.5 text-center text-[10px]"
          style={{ background: "#fff", color: SKMKJ.muted }}
        >
          {title}
        </div>
      </div>
      <div
        className="max-h-[340px] overflow-auto p-2.5"
        style={{
          background: `radial-gradient(circle at 12% 12%, rgba(21,94,117,0.1), transparent 28%), linear-gradient(145deg, ${SKMKJ.bgA}, ${SKMKJ.bgB})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

type HotspotProps = {
  active: boolean;
  label?: string;
  children: ReactNode;
  className?: string;
};

export function Hotspot({ active, label, children, className }: HotspotProps) {
  return (
    <div className={cn("relative transition-all duration-300", className)}>
      {active && (
        <span
          className="pointer-events-none absolute -top-2 -right-2 z-10 rounded-full px-1.5 py-0.5 text-[9px] font-bold text-white shadow-md"
          style={{ background: SKMKJ.teal }}
        >
          {label ?? "Tekan"}
        </span>
      )}
      <div
        className={cn("rounded-md transition-all duration-300", active && "ring-2 ring-offset-2")}
        style={
          active
            ? {
                boxShadow: `0 0 0 4px ${SKMKJ.highlightGlow}`,
                outline: `2px solid ${SKMKJ.highlightRing}`,
                outlineOffset: "2px",
              }
            : undefined
        }
      >
        {children}
      </div>
    </div>
  );
}