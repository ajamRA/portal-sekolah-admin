import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";

import { MiniWindow } from "@/components/guide/MiniWindow";
import { SKMKJ } from "@/components/guide/mock-theme";
import { ModuleMockPreview } from "@/components/guide/ModuleMockPreview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MODULES } from "@/data/modules";
import { getModuleGuide } from "@/data/module-guides";
import { cn } from "@/lib/utils";

type ModuleGuidePanelProps = {
  activeKey: string | null;
  onClose: () => void;
};

export function ModuleGuidePanel({ activeKey, onClose }: ModuleGuidePanelProps) {
  const guide = activeKey ? getModuleGuide(activeKey) : null;
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    setStepIndex(0);
  }, [activeKey]);

  useEffect(() => {
    if (!activeKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeKey, onClose]);

  if (!guide) return null;

  const module = MODULES.find((m) => m.key === guide.key);
  const activeStep = guide.steps[stepIndex] ?? guide.steps[0];
  const href = module?.href ?? (guide.key === "hub" ? "../index.html" : undefined);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="grid max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-[#fffdf9] shadow-2xl lg:grid-cols-[1fr_340px]"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-title"
      >
        <div className="flex flex-col border-b border-border lg:border-b-0 lg:border-r">
          <div className="flex items-start justify-between gap-3 border-b border-border/70 px-4 py-4">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <Badge variant={guide.key === "hub" ? "secondary" : guide.category}>{guide.category}</Badge>
                <Badge variant="outline">Panduan penggunaan</Badge>
              </div>
              <h2 id="guide-title" className="text-lg font-bold tracking-tight">
                {guide.label}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{guide.purpose}</p>
              <p className="mt-1 text-xs text-muted-foreground">Untuk: {guide.audience}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-border p-2 text-muted-foreground hover:bg-white"
              aria-label="Tutup"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="flex-1 space-y-2 overflow-y-auto p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Langkah demi langkah</p>
            {guide.steps.map((step, index) => {
              const active = index === stepIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setStepIndex(index)}
                  className={cn(
                    "w-full rounded-xl border p-3 text-left transition-colors",
                    active ? "shadow-sm" : "border-border/70 bg-white hover:border-[#0f766e]/30",
                  )}
                  style={
                    active
                      ? { borderColor: "rgba(15,118,110,0.35)", background: SKMKJ.tealLight }
                      : undefined
                  }
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "grid size-6 place-items-center rounded-full text-xs font-bold",
                        active ? "text-white" : "bg-muted text-muted-foreground",
                      )}
                      style={active ? { background: SKMKJ.teal } : undefined}
                    >
                      {index + 1}
                    </span>
                    <span className="text-sm font-semibold">{step.title}</span>
                  </div>
                  <p className="mt-2 pl-8 text-xs leading-relaxed text-muted-foreground">{step.action}</p>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 px-4 py-3">
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={stepIndex === 0}
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              >
                ← Sebelum
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={stepIndex >= guide.steps.length - 1}
                onClick={() => setStepIndex((i) => Math.min(guide.steps.length - 1, i + 1))}
              >
                Seterusnya →
              </Button>
            </div>
            {href && (
              <Button size="sm" variant="ghost" asChild>
                <a
                  href={href}
                  target={module?.mode === "external" ? "_blank" : undefined}
                  rel={module?.mode === "external" ? "noopener noreferrer" : undefined}
                >
                  Buka modul sebenar
                  <ArrowUpRight className="size-3" />
                </a>
              </Button>
            )}
          </div>
        </div>

        <div
          className="flex flex-col p-4"
          style={{ background: `linear-gradient(180deg, ${SKMKJ.bgA}, #fff)` }}
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Pratonton skrin
          </p>
          <MiniWindow title={guide.windowTitle}>
            <ModuleMockPreview guide={guide} activeHighlight={activeStep?.highlight ?? ""} />
          </MiniWindow>
          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            Highlight teal = bahagian yang perlu ditekan pada langkah {stepIndex + 1}
          </p>
        </div>
      </div>
    </div>
  );
}