/**
 * Domain model for a VR/3D surgical training SaaS prototype.
 * Aligned with simulation-based medical education (SBME) and telemetry-driven assessment.
 */

export type UUID = string;

export type RiskClass = "low" | "moderate" | "high" | "extreme";

export interface ProcedureStep {
  id: string;
  order: number;
  label: string;
  /** Target region in anatomical space (normalized 0–1 cube for demo) */
  target: { x: number; y: number; z: number };
  /** Allowed deviation radius for skill scoring */
  tolerance: number;
  /** Expected duration band (seconds) */
  durationBand: { min: number; max: number };
  criticality: RiskClass;
}

export interface ProcedureTemplate {
  id: string;
  name: string;
  specialty: string;
  synopsis: string;
  riskClass: RiskClass;
  estimatedMinutes: number;
  steps: ProcedureStep[];
  /** References to mesh assets / DICOM series (conceptual) */
  assetRefs: string[];
}

export interface SessionConfig {
  procedureId: string;
  userId: UUID;
  /** e.g. Quest 3, PCVR, WebXR fallback */
  deviceProfile: "web_demo" | "pc_vr" | "standalone_vr";
  difficulty: "training" | "exam" | "remediation";
  hapticsEnabled: boolean;
}

export interface PoseSample {
  t: number;
  position: [number, number, number];
  quaternion: [number, number, number, number];
}

export interface TelemetryEvent {
  sessionId: UUID;
  stepId: string;
  type: "step_enter" | "step_complete" | "error" | "bleed_sim" | "instrument_swap";
  timestamp: number;
  payload?: Record<string, unknown>;
}

export interface SkillVector {
  spatialAccuracy: number;
  temporalControl: number;
  economyOfMotion: number;
  errorRecovery: number;
}

export interface RunAssessment {
  sessionId: UUID;
  procedureId: string;
  completedAt: number;
  skill: SkillVector;
  passThreshold: number;
  passed: boolean;
  narrative: string;
}

export interface SimulationState {
  sessionId: UUID;
  procedure: ProcedureTemplate;
  currentStepIndex: number;
  startedAt: number;
  elapsedSec: number;
  isComplete: boolean;
  events: TelemetryEvent[];
}
