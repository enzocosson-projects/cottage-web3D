import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../Context";

import styles from "./Transition.module.scss";

function Transition() {
  const {
    visiteGalets,
    visiteMarais,
    visiteEtangs,
    visiteHerbier,
    visiteCanopee,
    visiteLotus,
    visiteGoeland,
    visiteNautic,
    visiteNid,
    visiteHeron,
    visiteRestaurant,
    goHome,
    playWou,
    playBouing,
  } = useAppContext();
  const navigateTo = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const transitions = [
      { state: visiteGalets, path: "/galets" },
      { state: visiteMarais, path: "/marais" },
      { state: visiteEtangs, path: "/etangs" },
      { state: visiteHerbier, path: "/herbier" },
      { state: visiteCanopee, path: "/canopee" },
      { state: visiteLotus, path: "/lotus" },
      { state: visiteGoeland, path: "/goeland" },
      { state: visiteNautic, path: "/nautic" },
      { state: visiteNid, path: "/nid" },
      { state: visiteHeron, path: "/heron" },
      { state: visiteRestaurant, path: "/restaurant" },
      { state: goHome, path: "/" },
    ];

    transitions.forEach(({ state, path }) => {
      if (state) {
        playWou();
        setLoading(true);
        setTimeout(() => {
          navigateTo(path);
          setLoading(false);
          playBouing();
        }, 1000);
      }
    });
  }, [
    visiteGalets,
    visiteMarais,
    visiteEtangs,
    visiteHerbier,
    visiteCanopee,
    visiteLotus,
    visiteGoeland,
    visiteNautic,
    visiteNid,
    visiteHeron,
    visiteRestaurant,
  ]);

  return (
    <div
      className={`
        ${styles.main}
        ${loading ? styles.mainVisible : ""}
      `}
    >
      <div
        className={`
          ${styles.circle}
          ${loading ? styles.circleVisible : ""}
        `}
      ></div>
    </div>
  );
}

export default Transition;
