import { useEffect, useRef, useState } from "react";

export function SketchfabControlledViewer({
  modelId,
  currentStepIndex,
  isComplete,
}) {
  const iframeRef = useRef(null);
  const [api, setApi] = useState(null);

  // 🔹 Initialize viewer
  useEffect(() => {
    if (!modelId) return;

    const client = new window.Sketchfab(iframeRef.current);

    client.init(modelId, {
      autostart: 1,
      preload: 1,
      ui_controls: 1,
      ui_infos: 0,
      success: function (apiInstance) {
        apiInstance.start();

        apiInstance.addEventListener("viewerready", () => {
          console.log("✅ Sketchfab Viewer Ready");
          setApi(apiInstance);
        });
      },
      error: function () {
        console.error("❌ Sketchfab API error");
      },
    });
  }, [modelId]);

  // 🔥 STEP-BASED CONTROL LOGIC
  useEffect(() => {
    if (!api) return;

    console.log("🎯 Step:", currentStepIndex);

    switch (currentStepIndex) {
      case 0:
        api.setCameraLookAt([0, 0, 2], [0, 0, 0], 1);
        break;

      case 1:
        api.setCameraLookAt([2, 0, 0], [0, 0, 0], 1);
        break;

      case 2:
        api.setCameraLookAt([0, 2, 0], [0, 0, 0], 1);

        // Highlight arteries example
        api.getMaterialList((err, materials) => {
          if (err) return;

          materials.forEach((mat) => {
            if (mat.name.toLowerCase().includes("artery")) {
              api.setMaterial(mat.id, {
                emissive: [1, 0, 0],
              });
            }
          });
        });
        break;

      default:
        break;
    }
  }, [currentStepIndex, api]);

  // 🔹 Completion behavior
  useEffect(() => {
    if (!api || !isComplete) return;

    console.log("🎉 Simulation complete");

    api.setCameraLookAt([3, 3, 3], [0, 0, 0], 2);
  }, [isComplete, api]);

  return (
    <iframe
      ref={iframeRef}
      title="3D Surgical Model"
      className="w-full h-[500px]"
      frameBorder="0"
      allow="autoplay; fullscreen; xr-spatial-tracking"
    />
  );
}