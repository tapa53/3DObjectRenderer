import { useRef, useState, Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Html } from "@react-three/drei";
import { Physics, usePlane, useBox } from "@react-three/cannon";
import "./App.css";

// --- Physics Model Component ---

/**
 * Component responsible for loading and displaying the GLTF model
 * and attaching a physics body (a simplified bounding box).
 */
function GltfPhysicsModel({ url, ...props }) {
  // 1. Load the visual scene
  const { scene } = useGLTF(url);

  // 2. Define the physics body (a box shape is a good default for complex geometry)
  // The useBox hook returns an array: [ref for the visual mesh, api for controlling the body]
  const [ref, api] = useBox(() => ({
    mass: 1, // The object has mass, so it will fall
    position: [0, 5, 0], // Start it higher up so it has room to fall
    args: [1, 0.3, 1], // Simplified physics bounding box size
    ...props,
  }));

  // Ensure the loaded scene and its children cast/receive shadows
  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  // 3. The primitive object's ref is tied to the physics body ref
  return <primitive object={scene} ref={ref} scale={1} />;
}

// --- Physics Ground Plane ---

/**
 * Component for the static ground plane (mass: 0).
 */
function Ground(props) {
  // usePlane returns a physics body with a plane shape
  const [ref] = usePlane(() => ({
    mass: 0, // Mass 0 means it is static (immovable)
    rotation: [-Math.PI / 2, 0, 0], // Rotate 90 degrees on the X-axis to make it flat
    ...props,
  }));

  return (
    <mesh ref={ref} receiveShadow>
      <planeGeometry args={[10, 10]} />
      <meshStandardMaterial color="#374151" />
    </mesh>
  );
}

// --- Utility Components and Main Application ---

function ModelLoader() {
  return (
    <Html center>
      <div className="loader-box">LOADING 3D MODEL...</div>
    </Html>
  );
}

export default function App() {
  const [modelUrl, setModelUrl] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);

      if (modelUrl) {
        URL.revokeObjectURL(modelUrl);
      }

      setModelUrl(url);
    }
  };

  return (
    <div className="app-container">
      <h1 className="header">Local GLB File Viewer (Physics Enabled)</h1>
      <p className="paragraph">
        The object now falls due to gravity and lands on the static plane.
      </p>

      <div
        style={{
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          marginBottom: "1.5rem",
        }}
      >
        <input
          type="file"
          ref={fileInputRef}
          id="file-upload"
          accept=".gltf, .glb"
          onChange={handleFileChange}
          style={{ display: "none" }}
        />

        <label
          htmlFor="file-upload"
          style={{
            display: "inline-flex",
            gap: "8px",
            padding: "6px 12px",
            margin: "8px",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
            backgroundColor: "white",
            color: "#0964b0",
            cursor: "pointer",
            fontFamily: "sans-serif",
            fontSize: "14px",
            transition: "background-color 0.2s",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: "16px", height: "16px" }}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5-5m0 0l5 5m-5-5v12"
            />
          </svg>
          Upload File
        </label>
        <span
          style={{ color: modelUrl ? "#84CC16" : "#9CA3AF", fontSize: "14px" }}
        >
          {modelUrl
            ? "File Loaded! Click to Change."
            : "Select 3D Model (.glb / .gltf)"}
        </span>
      </div>

      <div className="canvas-wrapper">
        <Canvas camera={{ position: [0, 2, 5], fov: 60 }} shadows>
          <Physics gravity={[0, -9.81, 0]}>
            {" "}
            {/* Standard Earth gravity */}
            <Suspense fallback={<ModelLoader />}>
              <ambientLight intensity={0.4} />
              <directionalLight
                position={[5, 10, 5]}
                intensity={1}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
              />

              {/* 2. Use the dedicated Ground component with mass: 0 */}
              <Ground position={[0, -1, 0]} />

              {/* 3. Load the model, which now creates a physics body */}
              {modelUrl ? (
                <GltfPhysicsModel url={modelUrl} />
              ) : (
                <Html center>
                  <p
                    className="paragraph"
                    style={{
                      color: "#F59E0B",
                      fontSize: "1.2rem",
                      padding: "1rem",
                      backgroundColor: "rgba(0,0,0,0.5)",
                      borderRadius: "0.5rem",
                    }}
                  >
                    Select a model file to see it drop!
                  </p>
                </Html>
              )}
            </Suspense>
          </Physics>

          <OrbitControls enableDamping dampingFactor={0.1} />
        </Canvas>
      </div>
    </div>
  );
}
