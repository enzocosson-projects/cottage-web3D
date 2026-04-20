/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */
import { useRef } from "react";
import { useEffect } from "react";
import { useHelper, useDepthBuffer, SpotLight } from "@react-three/drei";
import { PointLightHelper } from "three";
import {
  EffectComposer,
  Vignette,
  Bloom,
  HueSaturation,
  SMAA,
  BrightnessContrast,
} from "@react-three/postprocessing";
import { useAppContext } from "../../Context";
import { gsap } from "gsap";

import { GUI } from "dat.gui";

function Environement() {
  const depthBuffer = useDepthBuffer({ frames: 1 });
  const ambientRef = useRef();
  const sunRef = useRef();

  const ref = useRef();
  const refSpotlightHelicopter = useRef();
  const phare = useRef();
  const bluePhare = useRef();
  // useHelper(ref, PointLightHelper, 1);
  // useHelper(phare, PointLightHelper, 1);

  const { lightIsClicked, launcherIsClicked } = useAppContext();

  useEffect(() => {
    if (launcherIsClicked || localStorage.getItem("alreadyLoad") === "true") {
      const tl = gsap.timeline({ repeat: -1 });

      tl.to(refSpotlightHelicopter.current.position, {
        x: -16,
        y: 15,
        z: 60,
        duration: 8,

        ease: "power1.inOut",
      }).to(refSpotlightHelicopter.current.position, {
        x: 300,
        y: 15,
        z: 300,
        duration: 10,
        delay: 3,
        ease: "power1.inOut",
      });

      return () => {
        tl.kill();
      };
    }
  }, [launcherIsClicked]);

  useEffect(() => {
    if (launcherIsClicked || localStorage.getItem("alreadyLoad") === "true") {
      const tl2 = gsap.timeline({ repeat: -1 });

      tl2.to(phare.current.position, {
        x: 404.5,
        duration: 15,

        ease: "linear",
      });
      return () => {
        tl2.kill();
      };
    }
  }, [launcherIsClicked]);

  useEffect(() => {
    if (launcherIsClicked || localStorage.getItem("alreadyLoad") === "true") {
      const tl3 = gsap.timeline({ repeat: -1 });

      tl3.to(bluePhare.current.position, {
        x: -401,
        duration: 20,

        ease: "linear",
      });
      return () => {
        tl3.kill();
      };
    }
  }, [launcherIsClicked]);

  let lightLayout = (
    <>
      {lightIsClicked && (
        <>
          <pointLight
            ref={ref}
            intensity={5000}
            color={0x1164b2}
            position={[-5, 40, -20]}
          />
        </>
      )}
    </>
  );

  return (
    <>
      <color
        attach="background"
        args={[lightIsClicked ? "#121b24" : "#A8EBFF"]}
      />

      <ambientLight
        ref={ambientRef}
        intensity={lightIsClicked ? 0.1 : 2}
        color={lightIsClicked ? 0x3f6fa0 : 0xa0a0fc}
      />

      <directionalLight
        ref={sunRef}
        intensity={lightIsClicked ? 0.1 : 6.5}
        color={lightIsClicked ? 0x3f6fa0 : 0xe8c37b}
        position={[80, 40, -80]}
      />
      {lightLayout}
      <spotLight
        intensity={lightIsClicked ? 500 : 0}
        color={0xffffff}
        position={[-440, 15, -190]}
        angle={0.4}
        penumbra={3}
        decay={1.6}
        distance={50}
        ref={refSpotlightHelicopter}
      />

      <pointLight
        ref={phare}
        intensity={lightIsClicked ? 50 : 0}
        color={0xffffff}
        position={[-396.5, -3, -15.3]}
      />
      <pointLight
        ref={bluePhare}
        intensity={lightIsClicked ? 50 : 0}
        color={0xffffa0}
        position={[399, -3, -17]}
      />
      <EffectComposer disableNormalPass multisampling={false}>
        <Bloom
          luminanceThreshold={0.1}
          radius={0.9}
          levels={lightIsClicked ? 2 : 1}
          intensity={lightIsClicked ? 0.9 : 1}
          mipmapBlur
        />
        <Vignette offset={0.3} darkness={0.7} eskil={false} />
        <HueSaturation hue={0} saturation={0.2} />
        {/* <SMAA /> */}
      </EffectComposer>
    </>
  );
}

export default Environement;
