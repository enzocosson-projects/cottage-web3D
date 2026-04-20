/* eslint-disable react/prop-types */
import { Vector3 } from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import { SpotLight } from "@react-three/drei";

export function Spotlight({ vec = new Vector3(), ...props }) {
  const light = useRef();
  const viewport = useThree((state) => state.viewport);
  useFrame((state) => {
    const mouseX = state.mouse.x;
    const mouseY = state.mouse.y;

    light.current.target.position.lerp(
      vec.set(
        (mouseX * viewport.width) / -2,
        (mouseY * viewport.height) / 2,
        0
      ),
      0.1
    );
    light.current.target.updateMatrixWorld();
  });

  return (
    <SpotLight
      castShadow
      ref={light}
      penumbra={1}
      distance={100}
      angle={5}
      attenuation={65}
      anglePower={5}
      intensity={10}
      color={"#e8c37b"}
      {...props}
    />
  );
}

export default Spotlight;
