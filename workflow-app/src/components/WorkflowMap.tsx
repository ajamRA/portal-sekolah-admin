import { Network } from "lucide-react";
import { useCallback, useMemo } from "react";
import {
  Background,
  BackgroundVariant,
  Controls,
  ReactFlow,
  type Edge,
  type Node,
  type OnNodeDrag,
  useNodesState,
} from "@xyflow/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WorkflowGuideProvider } from "@/components/guide/WorkflowGuideContext";
import { HubNode, ModuleNode } from "@/components/workflow-nodes";
import { MODULES, PORTAL_HUB, percentToFlowPosition } from "@/data/modules";

const STORAGE_KEY = "skmkj-workflow-positions-v1";

type HandleSide = "top" | "right" | "bottom" | "left";

function pickHandles(
  source: { x: number; y: number },
  target: { x: number; y: number },
): { sourceHandle: HandleSide; targetHandle: HandleSide } {
  const dx = target.x - source.x;
  const dy = target.y - source.y;

  if (Math.abs(dx) > Math.abs(dy)) {
    return dx > 0
      ? { sourceHandle: "right", targetHandle: "left" }
      : { sourceHandle: "left", targetHandle: "right" };
  }

  return dy > 0
    ? { sourceHandle: "bottom", targetHandle: "top" }
    : { sourceHandle: "top", targetHandle: "bottom" };
}

function buildEdgesFromNodes(nodes: Node[]): Edge[] {
  const hub = nodes.find((node) => node.id === "hub");
  if (!hub) return [];

  return MODULES.flatMap((mod) => {
    const targetNode = nodes.find((node) => node.id === mod.key);
    if (!targetNode) return [];

    const { sourceHandle, targetHandle } = pickHandles(hub.position, targetNode.position);

    return [
      {
        id: `hub-${mod.key}`,
        source: "hub",
        target: mod.key,
        sourceHandle,
        targetHandle,
        type: "smoothstep",
        animated: true,
        style: { stroke: "#ff9500", strokeWidth: 2 },
      },
    ];
  });
}

const nodeTypes = {
  hub: HubNode,
  module: ModuleNode,
};

function buildInitialNodes(): Node[] {
  const saved = loadSavedPositions();
  const hubPosition = saved.hub ?? percentToFlowPosition(50, 50);

  return [
    {
      id: "hub",
      type: "hub",
      position: hubPosition,
      data: { title: PORTAL_HUB.title, url: PORTAL_HUB.url },
      draggable: true,
    },
    ...MODULES.map((mod) => ({
      id: mod.key,
      type: "module",
      position: saved[mod.key] ?? percentToFlowPosition(mod.x, mod.y),
      data: mod,
      draggable: true,
    })),
  ];
}

function loadSavedPositions(): Record<string, { x: number; y: number }> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, { x: number; y: number }>;
  } catch {
    return {};
  }
}

function savePositions(nodes: Node[]) {
  const positions = Object.fromEntries(nodes.map((node) => [node.id, node.position]));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
}

function WorkflowCanvas() {
  const initialNodes = useMemo(() => buildInitialNodes(), []);
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const edges = useMemo(() => buildEdgesFromNodes(nodes), [nodes]);

  const onNodeDragStop: OnNodeDrag = useCallback((_event, _node, draggedNodes) => {
    savePositions(draggedNodes);
  }, []);

  const resetLayout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  }, []);

  return (
    <WorkflowGuideProvider>
    <div className="relative h-[calc(100vh-148px)] min-h-[520px] w-full overflow-hidden rounded-2xl border border-border/80 bg-[radial-gradient(ellipse_at_top,rgba(255,149,0,0.12),transparent_55%),linear-gradient(180deg,#fffdf9,#fff5eb)]">
      <ReactFlow
        className="h-full w-full"
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onNodeDragStop={onNodeDragStop}
        nodeTypes={nodeTypes}
        nodeOrigin={[0.5, 0.5]}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        nodesConnectable={false}
        nodesDraggable
        panOnDrag
        panOnScroll
        zoomOnScroll
        minZoom={0.35}
        maxZoom={1.5}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#f0dcc8" />
        <Controls showInteractive={false} className="!shadow-md" />
      </ReactFlow>

      <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full border border-border/80 bg-white/90 px-3 py-1 text-xs text-muted-foreground shadow-sm backdrop-blur">
        Klik Cara guna pada kad · seret untuk susun · scroll untuk zoom
      </div>

      <button
        type="button"
        onClick={resetLayout}
        className="absolute top-3 right-14 z-10 rounded-md border border-border bg-white/90 px-2 py-1 text-xs text-muted-foreground shadow-sm backdrop-blur hover:bg-white"
      >
        Reset susunan
      </button>
    </div>
    </WorkflowGuideProvider>
  );
}

export function WorkflowMap() {
  return <WorkflowCanvas />;
}

export function WorkflowHeader() {
  return (
    <header className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card/90 px-4 py-3 shadow-sm backdrop-blur">
      <div className="flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground shadow-md">
          <Network className="size-5" />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-tight">Ekosistem Digital SKMKJ</h1>
          <p className="text-xs text-muted-foreground">1 portal pusat · 8 modul · klik Cara guna untuk panduan</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Badge variant="secondary">Pilot v4</Badge>
        <Button size="sm" asChild>
          <a href="../index.html">← Portal Utama</a>
        </Button>
      </div>
    </header>
  );
}