import { useEffect, useState } from "react";
import styles from "./Footer.module.scss";
import { useAppContext } from "../../Context";

export function Footer() {
  const {
    toggleMusic,
    toggleLightClick,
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

  const [activeNav, setActiveNav] = useState(false);

  useEffect(() => {
    if (launcherIsClicked) {
      setTimeout(() => {
        setActiveNav(true);
      }, 9000);
    } else if (localStorage.getItem("alreadyLoad") === "true") {
      setActiveNav(true);
    }
  }, [launcherIsClicked]);

  return (
    <div className={styles.container}>
      <div
        className={`${styles.main} ${
          etangsIsClicked ||
          maraisIsClicked ||
          galetsIsClicked ||
          herbierIsClicked ||
          canopeeIsClicked ||
          lotusIsClicked ||
          goelandIsClicked ||
          nauticIsClicked ||
          nidIsClicked ||
          heronIsClicked ||
          restaurantIsClicked ||
          !activeNav
            ? styles.main__hidden
            : ""
        }`}
      >
        <p>Copyright © 2026 | Les cottages du Bélvédère</p>
        <span>Enzo Cossond</span>
      </div>
    </div>
  );
}
