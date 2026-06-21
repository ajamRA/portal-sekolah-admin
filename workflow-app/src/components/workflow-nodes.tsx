import { BookOpen, Home } from "lucide-react";
import { memo } from "react";
import { type Node, type NodeProps, Position } from "@xyflow/react";

import {
  BaseNode,
  BaseNodeContent,
  BaseNodeFooter,
  BaseNodeHeader,
  BaseNodeHeaderTitle,
} from "@/components/base-node";
import { BaseHandle } from "@/components/base-handle";
import { useWorkflowGuide } from "@/components/guide/WorkflowGuideContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CATEGORY_RING, type CategoryKey, type PortalModule } from "@/data/modules";
import { cn } from "@/lib/utils";

function categoryBadgeVariant(category: CategoryKey) {
  return category;
}

export type HubNodeData = {
  title: string;
  url: string;
};

export type ModuleNodeData = PortalModule;

export const HubNode = memo(({ data }: NodeProps<Node<HubNodeData, "hub">>) => {
  const { openGuide } = useWorkflowGuide();

  return (
    <BaseNode className="w-[200px] border-primary/40 bg-white/95 shadow-[0_0_0_6px_rgba(255,149,0,0.08),0_20px_50px_rgba(255,106,0,0.15)]">
      <BaseHandle type="source" position={Position.Top} id="top" className="!opacity-0" />
      <BaseHandle type="source" position={Position.Right} id="right" className="!opacity-0" />
      <BaseHandle type="source" position={Position.Bottom} id="bottom" className="!opacity-0" />
      <BaseHandle type="source" position={Position.Left} id="left" className="!opacity-0" />

      <BaseNodeHeader className="flex-col items-center border-b-0 pb-0 text-center">
        <div className="mb-2 grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
          <Home className="size-6" />
        </div>
        <Badge variant="secondary">Pusat</Badge>
        <BaseNodeHeaderTitle className="text-lg">{data.title}</BaseNodeHeaderTitle>
        <p className="text-xs text-muted-foreground">{data.url}</p>
      </BaseNodeHeader>
      <BaseNodeFooter className="flex-col gap-2 border-t-0 pt-0">
        <div className="flex justify-center gap-2">
          <Badge variant="outline">8 modul</Badge>
          <Badge variant="outline">4 kategori</Badge>
        </div>
        <Button
          variant="default"
          size="sm"
          className="nodrag h-7 w-full text-xs"
          onClick={() => openGuide("hub")}
        >
          <BookOpen className="size-3" />
          Apa ini?
        </Button>
      </BaseNodeFooter>
    </BaseNode>
  );
});
HubNode.displayName = "HubNode";

export const ModuleNode = memo(({ data }: NodeProps<Node<ModuleNodeData, "module">>) => {
  const { openGuide } = useWorkflowGuide();

  return (
    <BaseNode
      className={cn(
        "w-[156px] bg-white/95 backdrop-blur-sm",
        data.category === "murid" && "hover:shadow-blue-200/60",
        data.category === "pengurusan" && "hover:shadow-rose-200/60",
        data.category === "akademik" && "hover:shadow-violet-200/60",
        data.category === "koko" && "hover:shadow-orange-200/60",
      )}
    >
      <BaseHandle type="target" position={Position.Top} id="top" className="!opacity-0" />
      <BaseHandle type="target" position={Position.Right} id="right" className="!opacity-0" />
      <BaseHandle type="target" position={Position.Bottom} id="bottom" className="!opacity-0" />
      <BaseHandle type="target" position={Position.Left} id="left" className="!opacity-0" />

      <BaseNodeContent className="gap-2 p-3">
        <div className="flex items-center justify-between gap-2">
          <Badge variant={categoryBadgeVariant(data.category)}>{data.category}</Badge>
          <span className={cn("text-xs font-bold", CATEGORY_RING[data.category])}>{data.step}</span>
        </div>
        <BaseNodeHeaderTitle className="text-sm leading-tight">{data.label}</BaseNodeHeaderTitle>
        <p className="text-xs leading-snug text-muted-foreground line-clamp-2">{data.note}</p>
      </BaseNodeContent>
      <BaseNodeFooter className="border-t-0 pt-0">
        <Button
          variant="outline"
          size="sm"
          className="nodrag h-7 w-full text-xs"
          onClick={() => openGuide(data.key)}
        >
          <BookOpen className="size-3" />
          Cara guna
        </Button>
      </BaseNodeFooter>
    </BaseNode>
  );
});
ModuleNode.displayName = "ModuleNode";