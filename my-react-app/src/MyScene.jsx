// App.jsx or MyScene.jsx
import { Canvas } from '@react-three/fiber';
// ... any other imports (like components from drei)

function MyScene() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      {/* This Canvas component replaces all the raw THREE.Scene, 
          THREE.Renderer, and THREE.Camera setup from the manual. */}
      <Canvas>
        {/* Everything inside here uses JSX syntax to create Three.js objects */}
        <ambientLight intensity={0.5} />
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="orange" />
        </mesh>
      </Canvas>
    </div>
  );
}

export default MyScene; // If this is a separate file, import it into App.jsx