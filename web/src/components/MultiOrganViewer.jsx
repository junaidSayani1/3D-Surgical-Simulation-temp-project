import { useEffect, useRef, useState } from "react";

const MODELS = [
  {
    name: "Heart",
    id: "3f8072336ce94d18b3d0d055a1ece089",
  },
  {
    name: "Lungs",
    id: "c3f91521c53b43458afd509ea6ae2617",
  },
];

export function MultiOrganViewer({ currentStepIndex }) {
  const refs = useRef([]);
  const [apis, setApis] = useState([]);

  // 🔹 INIT VIEWERS
  useEffect(() => {
    const loaded = [];

    MODELS.forEach((model, i) => {
      const client = new window.Sketchfab(refs.current[i]);

      client.init(model.id, {
        autostart: 1,
        preload: 1,
        success: (api) => {
          api.start();

          api.addEventListener("viewerready", () => {
            loaded[i] = api;

            if (loaded.filter(Boolean).length === MODELS.length) {
              setApis([...loaded]);
            }
          });
        },
        error: () => console.error("Sketchfab error"),
      });
    });
  }, []);

  // 🔥 CAMERA SYNC
  const syncCamera = (sourceApi) => {
    sourceApi.getCameraLookAt((err, cam) => {
      if (err) return;

      apis.forEach((api) => {
        if (api !== sourceApi) {
          api.setCameraLookAt(cam.position, cam.target, 0);
        }
      });
    });
  };

  useEffect(() => {
    if (!apis.length) return;

    apis.forEach((api) => {
      api.addEventListener("camerachange", () => syncCamera(api));
    });
  }, [apis]);

  // 🔥 STEP CONTROL (SYNCED)
  useEffect(() => {
    if (!apis.length) return;

    apis.forEach((api) => {
      switch (currentStepIndex) {
        case 0:
          api.setCameraLookAt([0, 0, 3], [0, 0, 0], 1);
          break;

        case 1:
          api.setCameraLookAt([3, 0, 0], [0, 0, 0], 1);
          break;

        case 2:
          api.setCameraLookAt([0, 3, 0], [0, 0, 0], 1);

          // highlight vessels / structures
          api.getMaterialList((err, mats) => {
            if (err) return;

            mats.forEach((m) => {
              if (m.name.toLowerCase().includes("artery")) {
                api.setMaterial(m.id, {
                  emissive: [1, 0, 0],
                });
              }
            });
          });

          break;

        default:
          break;
      }
    });
  }, [currentStepIndex, apis]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {MODELS.map((model, i) => (
        <div key={model.name} className="rounded-xl overflow-hidden border">
          <div className="text-xs text-center p-1 bg-black text-white">
            {model.name}
          </div>

          <iframe
            ref={(el) => (refs.current[i] = el)}
            title={model.name}
            className="w-full h-[400px]"
            allow="autoplay; fullscreen; xr-spatial-tracking"
          />
        </div>
      ))}
    </div>
  );
}