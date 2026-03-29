import type { ProcedureTemplate } from "./types";

/** Curated demo procedures — extend with real mesh/DICOM pipelines in production. */
export const PROCEDURE_CATALOG: ProcedureTemplate[] = [
  {
    id: "lap-chole-demo",
    name: "Laparoscopic cholecystectomy (critical view)",
    specialty: "General surgery",
    synopsis:
      "Train identification of Calot’s triangle, safe dissection, and clip application before division — high-fidelity cognitive + psychomotor rehearsal.",
    riskClass: "high",
    estimatedMinutes: 45,
    assetRefs: ["mesh/gallbladder_lowpoly.glb", "dicom/anon_ct_abdomen.zip"],
    steps: [
      {
        id: "lc-1",
        order: 1,
        label: "Establish pneumoperitoneum & port placement",
        target: { x: 0.35, y: 0.55, z: 0.4 },
        tolerance: 0.12,
        durationBand: { min: 30, max: 120 },
        criticality: "moderate",
      },
      {
        id: "lc-2",
        order: 2,
        label: "Retract liver; expose gallbladder infundibulum",
        target: { x: 0.5, y: 0.45, z: 0.5 },
        tolerance: 0.1,
        durationBand: { min: 60, max: 240 },
        criticality: "high",
      },
      {
        id: "lc-3",
        order: 3,
        label: "Achieve critical view of safety (CVS)",
        target: { x: 0.55, y: 0.4, z: 0.48 },
        tolerance: 0.08,
        durationBand: { min: 120, max: 600 },
        criticality: "extreme",
      },
      {
        id: "lc-4",
        order: 4,
        label: "Clip & divide cystic duct and artery",
        target: { x: 0.52, y: 0.38, z: 0.46 },
        tolerance: 0.07,
        durationBand: { min: 90, max: 300 },
        criticality: "extreme",
      },
    ],
  },
  {
    id: "neuro-crani-demo",
    name: "Awake craniotomy — cortical mapping corridor",
    specialty: "Neurosurgery",
    synopsis:
      "Rehearse speech-motor corridor planning and intraoperative mapping protocols without patient risk.",
    riskClass: "extreme",
    estimatedMinutes: 90,
    assetRefs: ["mesh/brain_pial_lowpoly.glb"],
    steps: [
      {
        id: "nc-1",
        order: 1,
        label: "Register frameless navigation to MRI space",
        target: { x: 0.48, y: 0.52, z: 0.5 },
        tolerance: 0.09,
        durationBand: { min: 120, max: 400 },
        criticality: "high",
      },
      {
        id: "nc-2",
        order: 2,
        label: "Define eloquent cortex buffer zones",
        target: { x: 0.6, y: 0.45, z: 0.42 },
        tolerance: 0.08,
        durationBand: { min: 180, max: 900 },
        criticality: "extreme",
      },
    ],
  },
];

export function getProcedureById(id: string): ProcedureTemplate | undefined {
  return PROCEDURE_CATALOG.find((p) => p.id === id);
}
