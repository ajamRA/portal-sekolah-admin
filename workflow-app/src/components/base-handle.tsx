import type { ComponentProps } from "react";
import { Handle } from "@xyflow/react";

import { cn } from "@/lib/utils";

export function BaseHandle({ className, children, ...props }: ComponentProps<typeof Handle>) {
  return (
    <Handle
      {...props}
      className={cn(
        "h-[9px] w-[9px] rounded-full border border-orange-300 bg-orange-100 transition",
        className,
      )}
    >
      {children}
    </Handle>
  );
}