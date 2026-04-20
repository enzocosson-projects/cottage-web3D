/* eslint-disable react/no-unknown-property */

import { Sparkles } from "@react-three/drei";
import { useLoader } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import Barrieres from "../Autres/Barrieres";
import GardenDeco from "../Autres/Garden-deco";
import ChateauDeau from "../Batiments/Chateau-deau";
import HalleSportive from "../Batiments/Halle-sportive";
import Lampadaires from "../Batiments/Lampadaires";
import MaisonDesLacs from "../Batiments/Maisondeslacs";
import BeachBall from "../Beach/Beachball";
import Parasol from "../Beach/Parasol";
import Transat from "../Beach/Transat";
import { Map } from "../Map/Map-empty-5";
import { Restaurant } from "../Restaurant/Restaurant";
import RestaurantBase from "../Restaurant/Restaurant-base";
import Cottages from "../Cottages/Cottages";
import Helicopter from "../Transports/Helicopter";
import Plane from "../Transports/Plane";
// import Birds from "../Birds/Birds";
import BirdsStart from "../Birds/BirdsStart";
import { Sapin } from "../Sapin/Sapin-comp-max";
import BlueCar from "../Transports/Blue-car";
import Boat from "../Transports/Boat";
import Lifeboat from "../Transports/Lifeboat";
import Raft from "../Transports/Raft";
import RedCar from "../Transports/Red-car";
import RedSailboat from "../Transports/Red-sailboat";
import Sailboat from "../Transports/Sailboat2";
import Water from "../Water/Water";
import WaterCartoon from "../Water/Water-cartoon-comp";
// import Herbe from "../Herbe/Herbe";
// import Flowers from "../Autres/Flowers";
import { gsap } from "gsap";
import FlowersPots from "../Autres/Flowers-pots";
import Moon from "../Autres/Moon";

import { useAppContext } from "../../Context";

// import { GUI } from "dat.gui";

function Groupe() {
  const { launcherIsClicked, lightIsClicked } = useAppContext();

  const groupe = useRef();

  const texture = useLoader(THREE.TextureLoader, "/images/bienvenue.png");

  const logo = useRef();
  const img = useRef();
  const birdsStart = useRef();
  useEffect(() => {
    if (launcherIsClicked) {
      gsap.to(logo.current.scale, {
        x: innerWidth < 768 ? 0.15 : 0.3,
        y: innerWidth < 768 ? 0.15 : 0.3,
        z: innerWidth < 768 ? 0.15 : 0.3,
        delay: 4.5,
        duration: 1,
        ease: "elastic.out(1,0.3)",
        onComplete: () => {
          gsap.to(logo.current.scale, {
            x: 0,
            y: 0,
            z: 0,
            delay: 0.5,
            duration: 1,
            ease: "power2.inOut",
          });
        },
      });
    }
  }, [launcherIsClicked]);

  // useEffect(() => {
  //   const gui = new GUI();
  //   const Groupe = gui.addFolder("Groupe");
  //   Groupe.add(groupe.current.position, "x", -50, 50);
  //   Groupe.add(groupe.current.position, "y", -50, 50);
  //   Groupe.add(groupe.current.position, "z", -50, 50);
  //   Groupe.open();

  // const Logo = gui.addFolder("Logo");
  // Logo.add(logo.current.position, "x", -50, 50);
  // Logo.add(logo.current.position, "y", -50, 50);
  // Logo.add(logo.current.position, "z", -50, 50);
  // Logo.open();

  //   return () => {
  //     gui.destroy();
  //   };
  // }, []);

  // const { gl } = useThree();

  // useEffect(() => {
  //   console.log("Number of Triangles :", gl.info.render.triangles);
  // }, [gl]);

  let moonLayout = (
    <>
      {lightIsClicked && (
        <>
          <Moon position={[20, -30, -20]} rotation={[0, 0, 0]} scale={2} />
          <pointLight
            intensity={100000}
            color={0xaee8fc}
            position={[-63, 15, 90]}
          />
        </>
      )}
    </>
  );

  return (
    <>
      <group
        position={[2, 1, 2]}
        rotation={[0, 3.14, 0]}
        scale={10}
        ref={groupe}
      >
        <mesh
          scale={0}
          position={innerWidth < 768 ? [26, 6.5, 5.7] : [26, 6.5, 5.5]}
          rotation={[0, 1.5, 0]}
          ref={logo}
        >
          <planeGeometry attach="geometry" args={[10, 2]} />
          <meshBasicMaterial
            attach="material"
            map={texture}
            toneMapped={false}
            transparent={true}
            alphaTest={0.5}
            ref={img}
          />
        </mesh>
        {/* <Cloud
          position={[-30, 11, -13]}
          scale={2}
          rotation={[0, 0, 0]}
          opacity={0.5}
          color={"#fff"}
        />

        <Cloud
          position={[-5, 18, -50]}
          scale={3}
          width={50}
          rotation={[0, 0, 0]}
          opacity={0.5}
        />

        <Cloud
          position={[12, 10, -18]}
          scale={0.8}
          rotation={[0, 0, 0]}
          opacity={0.3}
        />

        <Cloud
          position={[5, 11, 5]}
          scale={2}
          rotation={[0, 0, 0]}
          opacity={0.5}
        />

        <Cloud
          position={[15, 11, 80]}
          scale={2}
          rotation={[0, 0, 0]}
          opacity={0.5}
        />

        <Cloud
          position={[-55, 25, 70]}
          scale={4}
          rotation={[0, 0, 0]}
          opacity={0.5}
        /> */}

        <Sparkles
          color="#fff3c7"
          position={[0, 0, 0]}
          scale={50}
          intensity={0.4}
          fadeFactor={0.1}
          count={700}
          maxOpacity={0.9}
          minOpacity={0.1}
          size={20}
          fadeOut={true}
          fadeIn={true}
          fadeOutSpeed={0.5}
          fadeInSpeed={0.5}
          speed={1}
        />

        {/* ----- map ------ */}
        <Map position={[0, 0, 0]} rotation={[0, 0, 0]} />

        <Water position={[0, 0, 0]} rotation={[0, 0, 0]} />

        <WaterCartoon position={[0, 0, 0]} rotation={[0, 0, 0]} />

        {/* ----- cottages ------ */}

        <Cottages position={[0, 0, 0]} rotation={[0, 0, 0]} />

        <Barrieres position={[0, 0, 0]} rotation={[0, 0, 0]} />

        {/* ----- sapin ------ */}

        <Sapin position={[0, 0, 0]} rotation={[0, 0, 0]} />

        {/* ----- Herbe ------ */}

        <GardenDeco position={[0, 0, 0]} rotation={[0, 0, 0]} />

        {/* <Herbe position={[0, 0, 0]} rotation={[0, 0, 0]} /> */}

        {/* <Flowers position={[0, 0, 0]} rotation={[0, 0, 0]} /> */}

        <FlowersPots position={[0, 0, 0]} rotation={[0, 0, 0]} />
        {/* ----- helicopter ------ */}

        <Helicopter
          position={[40, 3, 20]}
          rotation={[0, -0.8, 0.3]}
          scale={0.05}
        />

        {/* ----- boat ------ */}

        <Boat
          position={[1.85, -0.7, 3.1]}
          rotation={[0.2, 1.3, -0.3]}
          scale={0.16}
        />
        <Lifeboat
          position={[-2.45, -0.78, 7.6]}
          rotation={[0, 1.5, -0.1]}
          scale={0.5}
        />
        <Sailboat
          position={[0.18, -0.88, 3.9]}
          rotation={[0, 1.8, -0.1]}
          scale={0.018}
        />
        <RedSailboat
          position={[0.5, -0.8, 9]}
          rotation={[0, -1.2, -0.1]}
          scale={0.07}
        />
        <Raft
          position={[15, -0.72, 30]}
          rotation={[0, -0.6, -0.2]}
          scale={0.05}
        />

        <BlueCar
          position={[-40, -0.53, 1.9]}
          rotation={[0, 1.57, 0]}
          scale={0.004}
        />

        <RedCar
          position={[40, -0.49, 1.72]}
          rotation={[0, 1.57, 0]}
          scale={0.16}
        />

        {/* ----- beach ball ------ */}

        <BeachBall position={[-9.968, -0.55, 5]} scale={0.4} />

        <Transat position={[-11, -0.56, 4]} rotation={[0, 2.3, 0]} scale={3} />

        <Transat
          position={[-9.4, -0.56, 4.3]}
          rotation={[0, 1.5, 0]}
          scale={3}
        />

        <Parasol position={[-10, -0.3, 4]} rotation={[-0.2, 0, 0]} scale={1} />

        {/* ----- planes ------ */}

        <Plane position={[-30, 4, 8]} rotation={[0, 1.5, 0]} scale={0.4} />

        {/* ----- birds ------ */}

        {/* <Birds position={[-30, 4, -15]} rotation={[0, -1.6, 0]} scale={0.3} /> */}

        <BirdsStart
          position={[29, 6.2, 6]}
          rotation={[0, 1.5, 0]}
          scale={0.3}
          ref={birdsStart}
        />

        {/* ----- restaurant ------ */}

        <Restaurant position={[0, 0, 0]} rotation={[0, 0, 0]} />
        <RestaurantBase position={[0, 0, 0]} rotation={[0, 0, 0]} />
        {/* ----- Batiments ------ */}

        <MaisonDesLacs position={[0, 0, 0]} rotation={[0, 0, 0]} />

        <HalleSportive
          position={[0, 0, 0]}
          rotation={[0, 0, 0]}
          scale={[1, 1.2, 1]}
        />

        <ChateauDeau position={[0, 0, 0]} rotation={[0, 0, 0]} />

        <Lampadaires position={[0, 0, 0]} rotation={[0, 0, 0]} scale={0.97} />

        {moonLayout}
      </group>
    </>
  );
}

export default Groupe;
