import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows, OrbitControls } from '@react-three/drei';
import Avatar from './Avatar';

function Loader() {
  return (
    <mesh>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial color="#d4af37" wireframe />
    </mesh>
  );
}

export default function AvatarScene() {
  return (
    <Canvas
      camera={{ position: [0, 1.4, 3.2], fov: 35 }}
      dpr={[1, 2]}
      gl={{ antialias: true }}
    >
      <ambientLight intensity={0.6} />
      <spotLight
        position={[3, 5, 3]}
        angle={0.3}
        penumbra={1}
        intensity={1.2}
        color="#f0d76a"
        castShadow
      />
      <pointLight position={[-3, 2, -2]} intensity={0.4} color="#ffffff" />

      <Suspense fallback={<Loader />}>
        <Avatar position={[0, -1.55, 0]} scale={1.15} />
        <Environment preset="city" />
        <ContactShadows
          position={[0, -1.55, 0]}
          opacity={0.5}
          scale={5}
          blur={2.5}
          far={2}
        />
      </Suspense>

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 2.4}
        maxPolarAngle={Math.PI / 2.1}
        minAzimuthAngle={-0.6}
        maxAzimuthAngle={0.6}
      />
    </Canvas>
  );
}
