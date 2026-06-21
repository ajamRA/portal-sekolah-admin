import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import { ModuleGuidePanel } from "@/components/guide/ModuleGuidePanel";

type WorkflowGuideContextValue = {
  openGuide: (key: string) => void;
  closeGuide: () => void;
};

const WorkflowGuideContext = createContext<WorkflowGuideContextValue | null>(null);

export function WorkflowGuideProvider({ children }: { children: ReactNode }) {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const openGuide = useCallback((key: string) => {
    setActiveKey(key);
  }, []);

  const closeGuide = useCallback(() => {
    setActiveKey(null);
  }, []);

  const value = useMemo(() => ({ openGuide, closeGuide }), [openGuide, closeGuide]);

  return (
    <WorkflowGuideContext.Provider value={value}>
      {children}
      <ModuleGuidePanel activeKey={activeKey} onClose={closeGuide} />
    </WorkflowGuideContext.Provider>
  );
}

export function useWorkflowGuide() {
  const ctx = useContext(WorkflowGuideContext);
  if (!ctx) {
    throw new Error("useWorkflowGuide must be used within WorkflowGuideProvider");
  }
  return ctx;
}