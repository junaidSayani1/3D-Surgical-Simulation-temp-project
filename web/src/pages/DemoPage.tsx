import { useEffect, useState } from "react";
import { PROCEDURE_CATALOG } from "../core/procedureCatalog";
import { useSimulationSession } from "../hooks/useSimulationSession";
import { SketchfabControlledViewer } from "../components/SketchfabControlledViewer";
import { MultiOrganViewer } from "../components/MultiOrganViewer";

export function DemoPage() {
  const [procId, setProcId] = useState(PROCEDURE_CATALOG[0].id);
  const { state, reset, completeStep, assessment } = useSimulationSession(procId);
  const [t, setT] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setT((s) => s + 0.1), 100);
    return () => clearInterval(id);
  }, []);

  const proc = state.procedure;
  const step =
    state.currentStepIndex < proc.steps.length
      ? proc.steps[state.currentStepIndex]
      : proc.steps[proc.steps.length - 1];

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-24 md:px-6 md:pt-28">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-white md:text-4xl">
          Interactive OR rehearsal
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* 🔥 3D VIEWER */}
        <div className="lg:col-span-3">
          <div className="overflow-hidden rounded-2xl border border-clinical-700/60 bg-clinical-900 shadow-2xl shadow-black/40">
            {/* <SketchfabControlledViewer
              modelId="3f8072336ce94d18b3d0d055a1ece089"
              currentStepIndex={state.currentStepIndex}
              isComplete={state.isComplete}
            /> */}
          <MultiOrganViewer currentStepIndex={state.currentStepIndex} />
          </div>

          <p className="mt-3 text-center text-[11px] text-clinical-500">
            Drag to orbit · scroll to zoom · step-based camera + highlighting
          </p>
        </div>

        {/* 🔹 SIDE PANEL (unchanged) */}
        <aside className="flex flex-col gap-4 lg:col-span-2">
          <div className="glass rounded-2xl p-5">
            <label className="text-xs text-clinical-500">Procedure</label>

            <select
              className="mt-2 w-full rounded-lg border border-clinical-600 bg-clinical-900 px-3 py-2.5 text-sm text-white"
              value={procId}
              onChange={(e) => {
                setProcId(e.target.value);
                reset(e.target.value);
                setT(0);
              }}
            >
              {PROCEDURE_CATALOG.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>

            <p className="mt-3 text-xs text-clinical-400">{proc.synopsis}</p>
          </div>

          <div className="glass rounded-2xl p-5">
            <div className="flex justify-between text-xs text-clinical-500">
              <span>Session</span>
              <span>{state.sessionId.slice(0, 8)}…</span>
            </div>

            <div className="mt-3 flex justify-between">
              <span>Elapsed</span>
              <span>{t.toFixed(1)}s</span>
            </div>

            {!state.isComplete ? (
              <>
                <div className="mt-4">
                  <p className="text-white">{step?.label}</p>
                </div>

                <button
                  onClick={completeStep}
                  className="mt-4 w-full rounded-xl bg-cyan-400 py-3 text-black"
                >
                  Mark step complete
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  reset(procId);
                  setT(0);
                }}
                className="mt-4 w-full rounded-xl border py-3 text-white"
              >
                Restart
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}