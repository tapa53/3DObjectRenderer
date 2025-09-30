import { useRef, useState, Suspense, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Html, Environment } from "@react-three/drei";
import * as THREE from "three";
import "./App.css";

// --- Animated Model Component ---

/**
 * Component responsible for loading and displaying the GLTF model
 * and playing its animation.
 */
function GltfAnimatedModel({ url, ...props }) {
  const group = useRef();
  const { scene, animations } = useGLTF(url);
  const mixer = useRef();

  useEffect(() => {
    if (animations && animations.length > 0) {
      mixer.current = new THREE.AnimationMixer(scene);
      const action = mixer.current.clipAction(animations[0]);
      action.setLoop(THREE.LoopOnce, 1); // Play once
      action.clampWhenFinished = true; // Hold last frame

      // Delay the animation start by 1 second (1000ms)
      const timer = setTimeout(() => {
        action.play();
      }, 1000);

      return () => {
        clearTimeout(timer); // Clean up the timer on unmount
        if (mixer.current) {
          mixer.current.stopAllAction();
        }
      };
    }
  }, [scene, animations]);

  useFrame((state, delta) => {
    if (mixer.current) mixer.current.update(delta);
  });

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  return <primitive object={scene} ref={group} scale={1} />;
}

// --- Ground Plane (visual only, no physics) ---

function Ground(props) {
  return (
    <mesh receiveShadow {...props}>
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
      <h1 className="header">Local GLB File Viewer (Animation Enabled)</h1>
      <p className="paragraph">
        The object now plays its animation instead of falling.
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
          {/* Option 1: Add an environment map for realistic reflections */}
          <Environment preset="sunset" />

          {/* Option 2: Or, increase the intensity of existing lights */}
          <ambientLight intensity={1.5} />
          <directionalLight
            position={[5, 10, 5]}
            intensity={2}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />

          {/* Visual ground only */}
          <Ground position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]} />

          {/* Load the model, which now plays its animation */}
          <Suspense fallback={<ModelLoader />}>
            {modelUrl ? (
              <GltfAnimatedModel url={modelUrl} />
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
                  Select a model file to see its animation!
                </p>
              </Html>
            )}
          </Suspense>

          <OrbitControls enableDamping dampingFactor={0.1} />
        </Canvas>
      </div>
    </div>
  );
}
