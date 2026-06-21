import { WorkflowHeader, WorkflowMap } from "@/components/WorkflowMap";

export default function App() {
  return (
    <div className="relative mx-auto min-h-screen w-full max-w-6xl p-3 sm:p-4">
      <WorkflowHeader />
      <WorkflowMap />
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Klik <strong>Cara guna</strong> pada mana-mana modul untuk lihat panduan dan pratonton skrin
      </p>
    </div>
  );
}