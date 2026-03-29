export function HomePage({ onTryDemo }: { onTryDemo: () => void }) {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow bg-grid-clinical bg-[length:48px_48px]" />

      <section className="relative mx-auto max-w-6xl px-4 pb-24 pt-28 md:px-6 md:pt-32">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-cyan/25 bg-clinical-900/50 px-4 py-1.5 text-xs font-medium text-accent-cyan">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-teal opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-teal" />
          </span>
          Simulation-based medical education · Web prototype
        </div>
        <h1 className="max-w-4xl font-display text-4xl leading-[1.1] text-white md:text-6xl md:leading-[1.05]">
          Train risky surgeries in{" "}
          <span className="text-gradient italic">VR & true 3D</span> — before the OR.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-clinical-300 md:text-xl">
          SurgiSynth VR is a SaaS platform for immersive rehearsal: anatomically grounded scenarios,
          instrument telemetry, and proficiency analytics — so teams build muscle memory and decision
          quality without patient exposure.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onTryDemo}
            className="rounded-xl bg-gradient-to-r from-accent-teal to-accent-cyan px-8 py-3.5 text-sm font-semibold text-clinical-950 shadow-lg shadow-accent-cyan/25 transition hover:brightness-110"
          >
            Open interactive demo
          </button>
          <a
            href="#pillars"
            className="rounded-xl border border-clinical-600 px-6 py-3.5 text-sm font-medium text-clinical-200 hover:border-accent-cyan/50 hover:text-white"
          >
            Why it matters
          </a>
        </div>
        <dl className="mt-20 grid gap-8 sm:grid-cols-3">
          {[
            { k: "Risk reduction", v: "Rehearse CVS, neuro corridors, vascular steps with metrics." },
            { k: "Team-ready", v: "Session replay, skill vectors, and export for credentialing." },
            { k: "SaaS ops", v: "Tenant isolation, audit trails, and content versioning built-in." },
          ].map((row) => (
            <div key={row.k} className="glass rounded-2xl p-6">
              <dt className="font-display text-xl text-white">{row.k}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-clinical-400">{row.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="pillars" className="relative border-t border-clinical-800/80 bg-clinical-900/30 py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="font-display text-3xl text-white md:text-4xl">What we are building</h2>
          <p className="mt-3 max-w-2xl text-clinical-400">
            A vertically integrated stack: from patient-specific 3D assets to VR interaction layers,
            real-time telemetry, and assessment models aligned with competency frameworks.
          </p>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Immersive OR presence",
                body: "Room-scale VR with tracked instruments, bimanual tasks, and optional haptics. Fallback WebXR / 3D for browser demos.",
                icon: "◈",
              },
              {
                title: "Patient-specific anatomy",
                body: "Segmented meshes and volumetric references from DICOM; procedural steps mapped to anatomical targets.",
                icon: "◇",
              },
              {
                title: "Telemetry & analytics",
                body: "Pose streams, step timing, error events — distilled into skill vectors and session narratives for debrief.",
                icon: "◎",
              },
              {
                title: "Governance & scale",
                body: "Multi-tenant SaaS: SSO, audit logs, content pipelines, and versioned procedure libraries per hospital system.",
                icon: "▣",
              },
            ].map((card) => (
              <article
                key={card.title}
                className="group rounded-2xl border border-clinical-700/60 bg-clinical-850/50 p-8 transition hover:border-accent-cyan/40 hover:shadow-xl hover:shadow-accent-cyan/5"
              >
                <span className="text-2xl text-accent-teal/90">{card.icon}</span>
                <h3 className="mt-4 font-display text-xl text-white">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-clinical-400">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="overflow-hidden rounded-3xl border border-clinical-700/60 bg-gradient-to-br from-clinical-850 to-clinical-900 p-10 md:p-14">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-display text-3xl text-white">See the prototype in motion</h2>
                <p className="mt-3 max-w-xl text-clinical-400">
                  The live demo runs a real session state machine, 3D target orbs for each procedural
                  step, and a proficiency assessment — all in your browser.
                </p>
              </div>
              <button
                type="button"
                onClick={onTryDemo}
                className="shrink-0 rounded-xl bg-white/10 px-8 py-4 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
              >
                Launch demo →
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-clinical-800 py-10 text-center text-xs text-clinical-500">
        SurgiSynth VR — thesis / entrepreneurship prototype. Not for clinical use.
      </footer>
    </div>
  );
}
