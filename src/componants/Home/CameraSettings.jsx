import { useRef, useEffect, useState } from "react";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { useAppContext } from "../../Context";
import { gsap } from "gsap";

// import { GUI } from "dat.gui";

function CameraSettings() {
  const {
    etangsIsClicked,
    maraisIsClicked,
    galetsIsClicked,
    herbierIsClicked,
    canopeeIsClicked,
    lotusIsClicked,
    goelandIsClicked,
    nauticIsClicked,
    nidIsClicked,
    heronIsClicked,
    restaurantIsClicked,
    launcherIsClicked,
  } = useAppContext();

  const cameraRef = useRef();
  const controlsRef = useRef();

  useEffect(() => {
    if (launcherIsClicked) {
      setTimeout(() => {
        controlsRef.current.autoRotate = true;
      }, 9000);
    }
  }, [launcherIsClicked]);

  // useEffect(() => {
  //   const gui = new GUI();
  //   const cameraFolder = gui.addFolder("Camera");
  //   cameraFolder.add(cameraRef.current.position, "x", -500, 500);
  //   cameraFolder.add(cameraRef.current.position, "y", -500, 500);
  //   cameraFolder.add(cameraRef.current.position, "z", -500, 500);
  //   cameraFolder.open();

  //   const rotationFolder = gui.addFolder("Rotation Camera");
  //   rotationFolder.add(cameraRef.current.rotation, "x", 0, Math.PI * 2);
  //   rotationFolder.add(cameraRef.current.rotation, "y", 0, Math.PI * 2);
  //   rotationFolder.add(cameraRef.current.rotation, "z", 0, Math.PI * 2);
  //   rotationFolder.open();

  //   return () => {
  //     gui.destroy();
  //   };
  // }, []);

  const [positionCameraArray, setPositionCameraArray] = useState([]);

  useEffect(() => {
    if (
      localStorage.getItem("alreadyLoad") === "false" ||
      localStorage.getItem("alreadyLoad") === null
    ) {
      setPositionCameraArray([-286, 60, 200]);
    } else if (localStorage.getItem("alreadyLoad") === "true") {
      setPositionCameraArray([-9, 0, -80]);
      controlsRef.current.autoRotate = true;
    }
  }, [
    etangsIsClicked,
    maraisIsClicked,
    galetsIsClicked,
    herbierIsClicked,
    canopeeIsClicked,
    lotusIsClicked,
    goelandIsClicked,
    nauticIsClicked,
    nidIsClicked,
    heronIsClicked,
    restaurantIsClicked,
    launcherIsClicked,
  ]);

  useEffect(() => {
    if (localStorage.getItem("alreadyLoad") === null) {
      if (launcherIsClicked) {
        gsap.to(cameraRef.current.position, {
          duration: 5,
          x: -286,
          z: -60,
          ease: "power4.inOut",
        });
        gsap.to(
          cameraRef.current.position,
          {
            duration: 5,
            x: -9,
            y: 13,
            ease: "power4.inOut",
          },
          "-=1"
        );
      }
    }
  }, [launcherIsClicked]);

  // -------------- Etangs --------------

  useEffect(() => {
    if (etangsIsClicked) {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: -9,
        y: -2,
        z: -10,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -11,
        y: -0.8,
        z: -19,
        ease: "power2.inOut",
      });
    } else if (localStorage.getItem("alreadyLoad") === "true") {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: 0,
        y: 0,
        z: 0,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -9,
        y: 0,
        z: -60,
        ease: "power2.inOut",
      });
    }
  }, [etangsIsClicked, launcherIsClicked]);

  // -------------- Marais ----------------

  useEffect(() => {
    if (maraisIsClicked) {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: -16,
        y: -2,
        z: -10,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -19,
        y: -0.8,
        z: -19,
        ease: "power2.inOut",
      });
    } else if (localStorage.getItem("alreadyLoad") === "true") {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: 0,
        y: 0,
        z: 0,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -9,
        y: 0,
        z: -60,
        ease: "power2.inOut",
      });
    }
  }, [maraisIsClicked, launcherIsClicked]);

  // -------------- Galets ----------------

  useEffect(() => {
    if (galetsIsClicked) {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: -25,
        y: -2,
        z: -10,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -26,
        y: -0.8,
        z: -19,
        ease: "power2.inOut",
      });
    } else if (localStorage.getItem("alreadyLoad") === "true") {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: 0,
        y: 0,
        z: 0,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -9,
        y: 0,
        z: -60,
        ease: "power2.inOut",
      });
    }
  }, [galetsIsClicked, launcherIsClicked]);

  // -------------- Herbier ----------------

  useEffect(() => {
    if (herbierIsClicked) {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: -33,
        y: -2,
        z: -10,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -29,
        y: -0.8,
        z: -19,
        ease: "power2.inOut",
      });
    } else if (localStorage.getItem("alreadyLoad") === "true") {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: 0,
        y: 0,
        z: 0,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -9,
        y: 0,
        z: -60,
        ease: "power2.inOut",
      });
    }
  }, [herbierIsClicked, launcherIsClicked]);

  // -------------- Canopee ----------------

  useEffect(() => {
    if (canopeeIsClicked) {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: -45,
        y: -2,
        z: -2,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -42,
        y: -0.8,
        z: -12,
        ease: "power2.inOut",
      });
    } else if (localStorage.getItem("alreadyLoad") === "true") {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: 0,
        y: 0,
        z: 0,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -9,
        y: 0,
        z: -60,
        ease: "power2.inOut",
      });
    }
  }, [canopeeIsClicked, launcherIsClicked]);

  // -------------- Lotus ----------------

  useEffect(() => {
    if (lotusIsClicked) {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: -42,
        y: -2,
        z: 6,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -39,
        y: -0.3,
        z: -6,
        ease: "power2.inOut",
      });
    } else if (localStorage.getItem("alreadyLoad") === "true") {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: 0,
        y: 0,
        z: 0,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -9,
        y: 0,
        z: -60,
        ease: "power2.inOut",
      });
    }
  }, [lotusIsClicked, launcherIsClicked]);

  // -------------- Goeland ----------------

  useEffect(() => {
    if (goelandIsClicked) {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: -34,
        y: -2,
        z: 6,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -36,
        y: -0.3,
        z: -5,
        ease: "power2.inOut",
      });
    } else if (localStorage.getItem("alreadyLoad") === "true") {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: 0,
        y: 0,
        z: 0,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -9,
        y: 0,
        z: -60,
        ease: "power2.inOut",
      });
    }
  }, [goelandIsClicked, launcherIsClicked]);

  // -------------- Nautic ----------------

  useEffect(() => {
    if (nauticIsClicked) {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: -24,
        y: -2,
        z: 6,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -25,
        y: -0.3,
        z: -5,
        ease: "power2.inOut",
      });
    } else if (localStorage.getItem("alreadyLoad") === "true") {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: 0,
        y: 0,
        z: 0,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -9,
        y: 0,
        z: -60,
        ease: "power2.inOut",
      });
    }
  }, [nauticIsClicked, launcherIsClicked]);

  // -------------- Nid ----------------

  useEffect(() => {
    if (nidIsClicked) {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: -14,
        y: -2,
        z: 6,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -17,
        y: -0.3,
        z: -5,
        ease: "power2.inOut",
      });
    } else if (localStorage.getItem("alreadyLoad") === "true") {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: 0,
        y: 0,
        z: 0,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -9,
        y: 0,
        z: -60,
        ease: "power2.inOut",
      });
    }
  }, [nidIsClicked, launcherIsClicked]);

  // -------------- Heron ----------------

  useEffect(() => {
    if (heronIsClicked) {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: -6,
        y: -2,
        z: 6,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -2,
        y: -0.3,
        z: -5,
        ease: "power2.inOut",
      });
    } else if (localStorage.getItem("alreadyLoad") === "true") {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: 0,
        y: 0,
        z: 0,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -9,
        y: 0,
        z: -60,
        ease: "power2.inOut",
      });
    }
  }, [heronIsClicked, launcherIsClicked]);

  // -------------- Restaurant ----------------

  useEffect(() => {
    if (restaurantIsClicked) {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: 12,
        y: -2,
        z: 0,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: 9,
        y: 0,
        z: -20,
        ease: "power2.inOut",
      });
    } else if (localStorage.getItem("alreadyLoad") === "true") {
      gsap.to(controlsRef.current.target, {
        duration: 1,
        x: 0,
        y: 0,
        z: 0,
        ease: "power2.inOut",
      });
      gsap.to(cameraRef.current.position, {
        duration: 1,
        x: -9,
        y: 0,
        z: -60,
        ease: "power2.inOut",
      });
    }
  }, [restaurantIsClicked, launcherIsClicked]);

  return (
    <>
      <OrbitControls
        ref={controlsRef}
        autoRotate={false}
        autoRotateSpeed={0.5}
        enableZoom={false}
        enablePan={false}
        enableDamping={true}
        dampingFactor={0.04}
        minDistance={0}
        maxDistance={1000}
        enableRotate={true}
        maxPolarAngle={Math.PI / 2.3}
        target={[-5, -2, -10]}
      />

      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        position={positionCameraArray}
        // position={[-286, 0, 200]}
        rotation={[0, 0, 0]}
        fov={innerWidth < 768 ? 100 : 75}
        near={1}
        far={1500}
        shadows
      />
    </>
  );
}

export default CameraSettings;
