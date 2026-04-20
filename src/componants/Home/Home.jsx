/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */
import { Suspense, useRef, useState } from "react";
import { Header } from "../Header/Header";

import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import Loader from "../Loader/Loader";
import CameraSettings from "./CameraSettings";
import Environement from "./Environement";
import Groupe from "./Groupe";
import CursorFollow from "../CursorFollow/CursorFollow";
import { useAppContext } from "../../Context";
import styles from "./Home.module.scss";
import PopupEtangs from "../Cottages/Popup/Etangs/PopupEtangs";
import PopupMarais from "../Cottages/Popup/Marais/PopupMarais";
import PopupGalets from "../Cottages/Popup/Galets/PopupGalets";
import PopupHerbier from "../Cottages/Popup/Herbier/PopupHerbier";
import PopupCanopee from "../Cottages/Popup/Canopee/PopupCanopee";
import PopupGoeland from "../Cottages/Popup/Goeland/PopupGoeland";
import PopupHeron from "../Cottages/Popup/Heron/PopupHeron";
import PopupLotus from "../Cottages/Popup/Lotus/PopupLotus";
import PopupNautic from "../Cottages/Popup/Nautic/PopupNautic";
import PopupNid from "../Cottages/Popup/Nid/PopupNid";
import PopupRestaurant from "../Cottages/Popup/Restaurant/PopupRestaurant";

export function Home() {
  const { launcherIsClicked, handleClickLauncher, audioRef } = useAppContext();

  const fixedVolume = 0.2;
  if (audioRef.current) {
    audioRef.current.volume = fixedVolume;
  }

  let launcher =
    localStorage.getItem("alreadyLoad") === "false" ||
    localStorage.getItem("alreadyLoad") === null ? (
      <div
        className={
          launcherIsClicked
            ? `${styles.launcher} ${styles.launcher__clicked}`
            : styles.launcher
        }
      >
        {/* <h1>Les Cottages du Bélvèdére</h1> */}
        <img
          className={styles.logo__big}
          src="/images/logo.webp"
          alt="logo cottages du bélvédère"
        />
        <div className={styles.btn} onClick={handleClickLauncher}>
          <span>Explore</span>
        </div>
      </div>
    ) : null;

  let loader =
    localStorage.getItem("alreadyLoad") === "false" ||
    localStorage.getItem("alreadyLoad") === null ? (
      <Loader />
    ) : null;
  return (
    <div className={styles.home}>
      <Header />

      {loader}
      {launcher}

      {/* ------ Cursor ------ */}
      <CursorFollow />

      {/* ------ PopUp ------ */}
      <PopupEtangs />
      <PopupMarais />
      <PopupGalets />
      <PopupHerbier />
      <PopupCanopee />
      <PopupGoeland />
      <PopupHeron />
      <PopupLotus />
      <PopupNautic />
      <PopupNid />
      <PopupRestaurant />

      {/* ------ Home ------ */}

      <Suspense fallback={null}>
        <audio ref={audioRef} src="/sons/music-loop.mp3" loop />
        <Canvas
          performance={{ min: 0.3 }}
          dpr={[1, 1]}
          className={styles.webgl}
        >
          {/* <StatsGl className="stats" /> */}
          <Preload all />
          <CameraSettings />
          <Environement />
          <Groupe />
        </Canvas>
      </Suspense>
    </div>
  );
}
