export function ResearchPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-24 md:px-6 md:pt-28">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent-teal">Thesis prototype</p>
      <h1 className="mt-2 font-display text-3xl text-white md:text-4xl">System architecture & evaluation</h1>
      <p className="mt-4 text-clinical-400">
        This section summarizes the end-to-end stack implemented in code under <code className="rounded bg-clinical-800 px-1.5 py-0.5 text-sm text-accent-cyan">src/core</code> and the interactive layer in <code className="rounded bg-clinical-800 px-1.5 py-0.5 text-sm text-accent-cyan">src/demo</code>.
      </p>

      <div className="mt-10 space-y-10 text-sm leading-relaxed text-clinical-300">
        <section>
          <h2 className="font-display text-xl text-white">Research positioning</h2>
          <p className="mt-3">
            The prototype instantiates <strong className="text-clinical-200">simulation-based medical education (SBME)</strong> for
            high-risk procedures: cognitive rehearsal (anatomy, sequencing) and psychomotor practice (instrument paths) in
            tracked 3D space. Telemetry supports <strong className="text-clinical-200">objective proficiency metrics</strong> beyond
            subjective Likert surveys — aligned with competency-based medical education frameworks.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl text-white">Logical architecture</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 marker:text-accent-cyan">
            <li>
              <strong className="text-white">Content layer:</strong> procedure templates with ordered steps, anatomical targets
              (normalized coordinates mapping to patient meshes / DICOM-derived surfaces), and risk class.
            </li>
            <li>
              <strong className="text-white">Session layer:</strong> device profile (Web demo, PC VR, standalone), difficulty
              (training / exam / remediation), and immutable session identifiers for audit.
            </li>
            <li>
              <strong className="text-white">Simulation engine:</strong> state machine for step entry/complete events; extensible
              hooks for bleed simulation, instrument swap, and error events.
            </li>
            <li>
              <strong className="text-white">Assessment layer:</strong> skill vector (spatial accuracy, temporal control, economy
              of motion, error recovery) and pass thresholds — the demo uses deterministic heuristics; thesis work replaces
              these with fitted models on pose time-series.
            </li>
            <li>
              <strong className="text-white">Presentation layer:</strong> WebGL scene with environmental lighting, anatomical proxy
              geometry, procedural targets, and instrument proxy — sufficient for stakeholder demos and user studies.
            </li>
          </ol>
        </section>

        <section>
          <h2 className="font-display text-xl text-white">SaaS & compliance (design targets)</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-accent-teal">
            <li>Multi-tenant isolation, SSO, and role-based access for hospital IT.</li>
            <li>Audit trails on session start/end, assessment export, and content version pinning.</li>
            <li>PHI boundaries: anonymized DICOM pipelines; no patient data in this prototype.</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-clinical-700 bg-clinical-900/50 p-6">
          <h2 className="font-display text-xl text-white">Future empirical work</h2>
          <p className="mt-3">
            Compare VR cohort vs. traditional training on OSATS-style metrics; validate telemetry features against expert
            ratings; power analysis for non-inferiority trials. The codebase isolates <strong className="text-white">assessRun</strong> so
            statistical and ML models can swap in without changing the UX shell.
          </p>
        </section>
      </div>
    </div>
  );
}
