import type {
  RunAssessment,
  SessionConfig,
  SimulationState,
  SkillVector,
  TelemetryEvent,
  UUID,
} from "./types";
import { getProcedureById } from "./procedureCatalog";

function randomId(): UUID {
  return crypto.randomUUID();
}

/** Deterministic pseudo-random for reproducible demo scoring */
function hash01(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = Math.imul(31, h) + s.charCodeAt(i) | 0;
  return (h >>> 0) / 4294967296;
}

export function startSimulation(config: SessionConfig): SimulationState {
  const proc = getProcedureById(config.procedureId);
  if (!proc) throw new Error(`Unknown procedure: ${config.procedureId}`);

  const sessionId = randomId();
  return {
    sessionId,
    procedure: proc,
    currentStepIndex: 0,
    startedAt: Date.now(),
    elapsedSec: 0,
    isComplete: false,
    events: [
      {
        sessionId,
        stepId: proc.steps[0]?.id ?? "",
        type: "step_enter",
        timestamp: Date.now(),
        payload: { device: config.deviceProfile },
      },
    ],
  };
}

export function advanceStep(state: SimulationState): SimulationState {
  const next = state.currentStepIndex + 1;
  const proc = state.procedure;
  const step = proc.steps[state.currentStepIndex];
  const complete = next >= proc.steps.length;

  const ev: TelemetryEvent = {
    sessionId: state.sessionId,
    stepId: step.id,
    type: "step_complete",
    timestamp: Date.now(),
  };

  const events = [...state.events, ev];

  if (complete) {
    return {
      ...state,
      currentStepIndex: proc.steps.length,
      isComplete: true,
      events,
    };
  }

  const nextStep = proc.steps[next];
  events.push({
    sessionId: state.sessionId,
    stepId: nextStep.id,
    type: "step_enter",
    timestamp: Date.now(),
  });

  return {
    ...state,
    currentStepIndex: next,
    events,
  };
}

export function tickElapsed(state: SimulationState, elapsedSec: number): SimulationState {
  return { ...state, elapsedSec };
}

/**
 * Computes a skill vector and pass/fail from session telemetry (demo heuristic).
 * Thesis extension: replace with IRT models, time-series SVM, or deep metrics on raw poses.
 */
export function assessRun(state: SimulationState, config: SessionConfig): RunAssessment {
  const seed = state.sessionId + state.procedure.id;
  const n = Math.max(1, state.events.filter((e) => e.type === "step_complete").length);
  const base = 0.55 + 0.35 * hash01(seed);

  const skill: SkillVector = {
    spatialAccuracy: Math.min(0.99, base + 0.05 * hash01(seed + "s")),
    temporalControl: Math.min(0.99, base - 0.03 + 0.08 * hash01(seed + "t")),
    economyOfMotion: Math.min(0.99, base + 0.02 * hash01(seed + "e")),
    errorRecovery: Math.min(0.99, 0.7 + 0.25 * hash01(seed + "r")),
  };

  const mean =
    (skill.spatialAccuracy +
      skill.temporalControl +
      skill.economyOfMotion +
      skill.errorRecovery) /
    4;

  const passThreshold = config.difficulty === "exam" ? 0.82 : 0.72;
  const passed = state.isComplete && mean >= passThreshold;

  const narrative = passed
    ? `Completed ${state.procedure.name} with composite proficiency ${(mean * 100).toFixed(1)}%. Suitable for supervised OR progression.`
    : `Session ended below threshold (${(mean * 100).toFixed(1)}%). Remediation: repeat critical steps with guided feedback.`;

  return {
    sessionId: state.sessionId,
    procedureId: state.procedure.id,
    completedAt: Date.now(),
    skill,
    passThreshold,
    passed,
    narrative,
  };
}
