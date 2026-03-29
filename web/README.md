# SurgiSynth VR — frontend demo

## Setup

```bash
cd web
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Contents

- **Product** — marketing narrative and value proposition.
- **Live demo** — WebGL operating-room scene, procedure selector, step progression, skill assessment.
- **Thesis stack** — architecture summary aligned with the core TypeScript modules.

Core logic lives in `src/core/`; the 3D experience is in `src/demo/SurgicalScene.tsx`.
