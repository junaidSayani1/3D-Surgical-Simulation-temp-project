# SurgiSynth VR — PhD / thesis prototype specification

## Problem statement

High-risk surgical procedures impose a tension between **learning need** and **patient safety**. Traditional training (cadaver labs, observation) is resource-constrained and poorly scalable. Virtual reality combined with patient-specific 3D anatomy enables **repeatable, measurable rehearsal** before operating room exposure.

## Contribution (prototype-level)

1. **End-to-end domain model** for procedure templates, session configuration, telemetry events, and skill-vector assessment (`web/src/core`).
2. **Runnable simulation engine** with deterministic demo scoring, designed so statistical or ML-based assessors can replace `assessRun` without UI changes.
3. **Browser-based immersive demo** using WebGL (React Three Fiber): OR-like environment, anatomical proxy, step targets, instrument proxy — for entrepreneurship demos and IRB-friendly user studies without headset dependency.

## System decomposition

| Layer | Responsibility | Implementation |
|-------|----------------|------------------|
| Content | Procedures, steps, anatomical targets, asset references | `procedureCatalog.ts`, `types.ts` |
| Session | IDs, device profile, difficulty | `SessionConfig` in `types.ts`, `simulationEngine.ts` |
| Simulation | Step transitions, event log | `startSimulation`, `advanceStep` |
| Assessment | Skill vector, pass/fail, narrative | `assessRun` |
| Visualization | 3D scene, affordances | `demo/SurgicalScene.tsx` |

## Evaluation roadmap (thesis)

- **Validity**: correlate automated skill vectors with blinded expert video review (OSATS-like rubrics).
- **Learning outcomes**: pre/post tests; retention at 4–8 weeks; transfer to cadaver or sim lab.
- **Non-inferiority**: VR cohort vs. standard curriculum on standardized metrics.
- **Safety culture**: optional NASA-TLX or error-rate telemetry under stress scenarios.

## Ethics & deployment

- Prototype contains **no PHI**; production pipelines must enforce de-identification, consent, and hospital IRB approval for studies.
- Clinical use requires regulatory classification per jurisdiction (e.g., FDA SaMD pathway discussion with advisors).

## Repository map

- `web/` — Vite + React + TypeScript + Tailwind + Three.js demo application.
- `docs/THESIS_PROTOTYPE.md` — this document.

Run locally: `cd web && npm install && npm run dev`.
