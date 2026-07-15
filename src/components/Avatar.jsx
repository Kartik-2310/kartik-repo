import { useRef, useEffect, useState } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

// IMPORTANT: Put your exported .glb file at public/models/avatar.glb
// This component auto-loads it from there.

// How far to the side (X axis) the avatar starts from before walking in,
// and how long the walk-in takes (seconds).
const WALK_IN_DISTANCE = 1.8;
const WALK_IN_DURATION = 2.4;

export default function Avatar(props) {
  const group = useRef();
  const { scene, animations } = useGLTF('/models/avatar.glb');
  const { actions, names } = useAnimations(animations, group);
  const [arrived, setArrived] = useState(false);
  const startTime = useRef(null);

  // Try to find a "Walk" clip and an "Idle" clip by name (case-insensitive).
  // If your Mixamo clips are named differently, adjust the matching below
  // or just check console.log(names) to see what's actually in your file.
  const walkName = names.find((n) => /walk/i.test(n)) || names[0];
  const idleName = names.find((n) => /idle/i.test(n));

  useEffect(() => {
    if (!walkName) return;

    const walkAction = actions[walkName];
    walkAction?.reset().setLoop(2201, Infinity).fadeIn(0.3).play(); // 2201 = THREE.LoopRepeat

    return () => {
      walkAction?.fadeOut(0.3);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actions, walkName]);

  useEffect(() => {
    if (arrived && idleName && idleName !== walkName) {
      const walkAction = actions[walkName];
      const idleAction = actions[idleName];
      walkAction?.fadeOut(0.4);
      idleAction?.reset().fadeIn(0.4).play();
    } else if (arrived && walkName) {
      // No separate idle clip — just freeze the walk cycle on its current pose.
      const walkAction = actions[walkName];
      if (walkAction) walkAction.paused = true;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [arrived]);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    if (startTime.current === null) startTime.current = t;
    const elapsed = t - startTime.current;

    const baseY = props.position?.[1] ?? 0;
    const baseX = props.position?.[0] ?? 0;

    if (!arrived) {
      // Ease-out walk-in from the side toward the target X position.
      const progress = Math.min(elapsed / WALK_IN_DURATION, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      group.current.position.x = baseX - WALK_IN_DISTANCE * (1 - eased);
      group.current.position.y = baseY;

      if (progress >= 1) setArrived(true);
    } else {
      // Gentle idle breathing/sway once the avatar has arrived.
      group.current.position.x = baseX;
      group.current.position.y = baseY + Math.sin(t * 1.2) * 0.02;
      group.current.rotation.y = Math.sin(t * 0.3) * 0.08;
    }
  });

  return (
    <group ref={group} {...props} position={[props.position?.[0] ?? 0, props.position?.[1] ?? 0, props.position?.[2] ?? 0]} dispose={null}>
      <primitive object={scene} />
    </group>
  );
}

// Preload for faster initial render
useGLTF.preload('/models/avatar.glb');
