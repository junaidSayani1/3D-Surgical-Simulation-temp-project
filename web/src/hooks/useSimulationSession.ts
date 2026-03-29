import { useCallback, useMemo, useState } from "react";
import type { SessionConfig, SimulationState } from "../core/types";
import { advanceStep, assessRun, startSimulation } from "../core/simulationEngine";

export function useSimulationSession(initialProcedureId: string) {
  const [config] = useState<SessionConfig>({
    procedureId: initialProcedureId,
    userId: "demo-user",
    deviceProfile: "web_demo",
    difficulty: "training",
    hapticsEnabled: false,
  });

  const [state, setState] = useState<SimulationState>(() =>
    startSimulation({ ...config, procedureId: initialProcedureId })
  );

  const reset = useCallback(
    (procedureId: string) => {
      setState(
        startSimulation({
          ...config,
          procedureId,
        })
      );
    },
    [config]
  );

  const completeStep = useCallback(() => {
    setState((s) => advanceStep(s));
  }, []);

  const assessment = useMemo(() => {
    if (!state.isComplete) return null;
    return assessRun(state, config);
  }, [state, config]);

  return { state, config, reset, completeStep, assessment };
}
