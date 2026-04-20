/* eslint-disable react-refresh/only-export-components */
import PropTypes from "prop-types";
import { createContext, useContext, useEffect, useRef, useState } from "react";

const AppContext = createContext({
  audioRef: null,
});

export const AppContextProvider = ({ children }) => {
  const [isHover, setIsHover] = useState(false);

  // ----------------------clickToVisit----------------------
  const [visiteEtangs, setVisiteEtangs] = useState(false);
  const [visiteMarais, setVisiteMarais] = useState(false);
  const [visiteGalets, setVisiteGalets] = useState(false);
  const [visiteHerbier, setVisiteHerbier] = useState(false);
  const [visiteCanopee, setVisiteCanopee] = useState(false);
  const [visiteLotus, setVisiteLotus] = useState(false);
  const [visiteGoeland, setVisiteGoeland] = useState(false);
  const [visiteNautic, setVisiteNautic] = useState(false);
  const [visiteNid, setVisiteNid] = useState(false);
  const [visiteHeron, setVisiteHeron] = useState(false);
  const [visiteRestaurant, setVisiteRestaurant] = useState(false);

  const [goHome, setGoHome] = useState(false);
  // ----------------- Launcher ---------------

  const [launcherIsClicked, setLauncherIsClicked] = useState(false);

  const toggleLauncherClick = () => {
    setLauncherIsClicked(!launcherIsClicked);
  };

  // ------------------- Sound Interactions -------------------

  const playPop = () => {
    const audio = new Audio("/sons/pop.m4a");
    audio.play();
  };

  const playTulilu = () => {
    const audio = new Audio("/sons/tulilu.m4a");
    audio.play();
  };

  const playWou = () => {
    const audio = new Audio("/sons/wou.m4a");
    audio.play();
  };

  const playBouing = () => {
    const audio = new Audio("/sons/bouing.m4a");
    audio.play();
  };

  // ----------------- Music ---------------------
  const audioRef = useRef(null);

  const [audioEnabled, setAudioEnabled] = useState(true);

  const handleClickLauncher = () => {
    toggleLauncherClick();
    setTimeout(() => {
      localStorage.setItem("alreadyLoad", true);
    }, 3000);

    if (audioEnabled) {
      playTulilu();
      if (audioRef.current) {
        audioRef.current
          .play()
          .catch((error) =>
            console.error("Erreur lors de la lecture de l'audio :", error)
          );
      }
    }
  };

  const toggleMusic = () => {
    const newAudioStatus = !audioEnabled;
    setAudioEnabled(newAudioStatus);

    localStorage.setItem("audio", JSON.stringify(newAudioStatus));

    if (newAudioStatus) {
      playTulilu();
      if (audioRef.current) {
        audioRef.current
          .play()
          .catch((error) =>
            console.error("Erreur lors de la lecture de l'audio :", error)
          );
      }
    } else {
      playPop();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    }
  };

  // ---------------- Light -----------------

  const [lightIsClicked, setLightIsClicked] = useState(false);

  useEffect(() => {
    const lightStatus = localStorage.getItem("modeSombre");
    if (lightStatus !== null) {
      setLightIsClicked(JSON.parse(lightStatus));
    }
  }, []);

  const toggleLightClick = () => {
    const newLightStatus = !lightIsClicked;
    setLightIsClicked(newLightStatus);
    localStorage.setItem("modeSombre", JSON.stringify(newLightStatus));

    if (newLightStatus) {
      playTulilu();
    } else {
      playPop();
    }
  };

  // ----------------- Etangs -----------------

  const [etangsIsClicked, setEtangsIsClicked] = useState(false);

  const toggleEtangsClick = () => {
    if (localStorage.getItem("audio") === "true") {
      audioRef.current.play();
      if (etangsIsClicked) {
        playPop();
        setEtangsIsClicked(false);
      } else if (!etangsIsClicked) {
        playWou();
        setEtangsIsClicked(true);
      }
    } else {
      setEtangsIsClicked(!etangsIsClicked);
      localStorage.setItem("etangsIsOpen", true);
    }
  };

  // ----------------- Marais -----------------

  const [maraisIsClicked, setMaraisIsClicked] = useState(false);

  const toggleMaraisClick = () => {
    if (localStorage.getItem("audio") === "true") {
      audioRef.current.play();
      if (maraisIsClicked) {
        playPop();
        setMaraisIsClicked(false);
      } else if (!maraisIsClicked) {
        playWou();
        setMaraisIsClicked(true);
      }
    } else {
      setMaraisIsClicked(!maraisIsClicked);
    }
  };

  // ----------------- Galets -----------------

  const [galetsIsClicked, setGaletsIsClicked] = useState(false);

  const toggleGaletsClick = () => {
    if (localStorage.getItem("audio") === "true") {
      audioRef.current.play();
      if (galetsIsClicked) {
        playPop();
        setGaletsIsClicked(false);
      } else if (!galetsIsClicked) {
        playWou();
        setGaletsIsClicked(true);
      }
    } else {
      setGaletsIsClicked(!galetsIsClicked);
    }
  };

  // ----------------- Herbier -----------------

  const [herbierIsClicked, setHerbierIsClicked] = useState(false);

  const toggleHerbierClick = () => {
    if (localStorage.getItem("audio") === "true") {
      audioRef.current.play();
      if (herbierIsClicked) {
        playPop();
        setHerbierIsClicked(false);
      } else if (!herbierIsClicked) {
        playWou();
        setHerbierIsClicked(true);
      }
    } else {
      setHerbierIsClicked(!herbierIsClicked);
    }
  };

  // ----------------- Canopee -----------------

  const [canopeeIsClicked, setCanopeeIsClicked] = useState(false);

  const toggleCanopeeClick = () => {
    if (localStorage.getItem("audio") === "true") {
      audioRef.current.play();
      if (canopeeIsClicked) {
        playPop();
        setCanopeeIsClicked(false);
      } else if (!canopeeIsClicked) {
        playWou();
        setCanopeeIsClicked(true);
      }
    } else {
      setCanopeeIsClicked(!canopeeIsClicked);
    }
  };

  // ----------------- Lotus -----------------

  const [lotusIsClicked, setLotusIsClicked] = useState(false);

  const toggleLotusClick = () => {
    if (localStorage.getItem("audio") === "true") {
      audioRef.current.play();
      if (lotusIsClicked) {
        playPop();
        setLotusIsClicked(false);
      } else if (!lotusIsClicked) {
        playWou();
        setLotusIsClicked(true);
      }
    } else {
      setLotusIsClicked(!lotusIsClicked);
    }
  };

  // ----------------- Goeland -----------------

  const [goelandIsClicked, setGoelandIsClicked] = useState(false);

  const toggleGoelandClick = () => {
    if (localStorage.getItem("audio") === "true") {
      audioRef.current.play();
      if (goelandIsClicked) {
        playPop();
        setGoelandIsClicked(false);
      } else if (!goelandIsClicked) {
        playWou();
        setGoelandIsClicked(true);
      }
    } else {
      setGoelandIsClicked(!goelandIsClicked);
    }
  };

  // ----------------- Nautic -----------------

  const [nauticIsClicked, setNauticIsClicked] = useState(false);

  const toggleNauticClick = () => {
    if (localStorage.getItem("audio") === "true") {
      audioRef.current.play();
      if (nauticIsClicked) {
        playPop();
        setNauticIsClicked(false);
      } else if (!nauticIsClicked) {
        playWou();
        setNauticIsClicked(true);
      }
    } else {
      setNauticIsClicked(!nauticIsClicked);
    }
  };

  // ----------------- Nid -----------------

  const [nidIsClicked, setNidIsClicked] = useState(false);

  const toggleNidClick = () => {
    if (localStorage.getItem("audio") === "true") {
      audioRef.current.play();
      if (nidIsClicked) {
        playPop();
        setNidIsClicked(false);
      } else if (!nidIsClicked) {
        playWou();
        setNidIsClicked(true);
      }
    } else {
      setNidIsClicked(!nidIsClicked);
    }
  };

  // ----------------- Heron -----------------

  const [heronIsClicked, setHeronIsClicked] = useState(false);

  const toggleHeronClick = () => {
    if (localStorage.getItem("audio") === "true") {
      audioRef.current.play();
      if (heronIsClicked) {
        playPop();
        setHeronIsClicked(false);
      } else if (!heronIsClicked) {
        playWou();
        setHeronIsClicked(true);
      }
    } else {
      setHeronIsClicked(!heronIsClicked);
    }
  };

  // ----------------- Restaurant -----------------

  const [restaurantIsClicked, setRestaurantIsClicked] = useState(false);

  const toggleRestaurantClick = () => {
    if (localStorage.getItem("audio") === "true") {
      audioRef.current.play();
      if (restaurantIsClicked) {
        playPop();
        setRestaurantIsClicked(false);
      } else if (!restaurantIsClicked) {
        playWou();
        setRestaurantIsClicked(true);
      }
    } else {
      setRestaurantIsClicked(!restaurantIsClicked);
    }
  };

  // reset all states

  const resetAllStates = () => {
    setEtangsIsClicked(false);
    setMaraisIsClicked(false);
    setGaletsIsClicked(false);
    setHerbierIsClicked(false);
    setCanopeeIsClicked(false);
    setLotusIsClicked(false);
    setGoelandIsClicked(false);
    setNauticIsClicked(false);
    setNidIsClicked(false);
    setHeronIsClicked(false);
    setRestaurantIsClicked(false);
  };
  // ----------------- Logout -----------------

  const logout = () => {
    localStorage.removeItem("alreadyLoad");
    localStorage.removeItem("audio");
    localStorage.removeItem("modeSombre");
    window.location.reload();
  };

  const appProps = {
    isHover,
    setIsHover,
    // ----------------- Etangs -----------------
    etangsIsClicked,
    setEtangsIsClicked,
    toggleEtangsClick,
    visiteEtangs,
    setVisiteEtangs,
    // ----------------- Marais -----------------
    maraisIsClicked,
    setMaraisIsClicked,
    toggleMaraisClick,
    visiteMarais,
    setVisiteMarais,
    // ----------------- Galets -----------------
    galetsIsClicked,
    setGaletsIsClicked,
    toggleGaletsClick,
    visiteGalets,
    setVisiteGalets,
    // ----------------- Herbier -----------------
    herbierIsClicked,
    setHerbierIsClicked,
    toggleHerbierClick,
    visiteHerbier,
    setVisiteHerbier,
    // ----------------- Canopee -----------------
    canopeeIsClicked,
    setCanopeeIsClicked,
    toggleCanopeeClick,
    visiteCanopee,
    setVisiteCanopee,
    // ----------------- Lotus -----------------
    lotusIsClicked,
    setLotusIsClicked,
    toggleLotusClick,
    visiteLotus,
    setVisiteLotus,
    // ----------------- Goeland -----------------
    goelandIsClicked,
    setGoelandIsClicked,
    toggleGoelandClick,
    visiteGoeland,
    setVisiteGoeland,
    // ----------------- Nautic -----------------
    nauticIsClicked,
    setNauticIsClicked,
    toggleNauticClick,
    visiteNautic,
    setVisiteNautic,
    // ----------------- Nid -----------------
    nidIsClicked,
    setNidIsClicked,
    toggleNidClick,
    visiteNid,
    setVisiteNid,
    // ----------------- Heron -----------------
    heronIsClicked,
    setHeronIsClicked,
    toggleHeronClick,
    visiteHeron,
    setVisiteHeron,

    // ----------------- Restaurant -----------------
    restaurantIsClicked,
    setRestaurantIsClicked,
    toggleRestaurantClick,
    visiteRestaurant,
    setVisiteRestaurant,

    // ----------------- Launcher -----------------
    launcherIsClicked,
    setLauncherIsClicked,
    handleClickLauncher,
    audioRef,
    toggleMusic,
    lightIsClicked,
    setLightIsClicked,
    toggleLightClick,
    audioEnabled,
    setAudioEnabled,
    goHome,
    setGoHome,
    logout,
    resetAllStates,
    // ----------------- Sound Interactions -------------------
    playPop,
    playTulilu,
    playWou,
    playBouing,
  };

  return <AppContext.Provider value={appProps}>{children}</AppContext.Provider>;
};

AppContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useAppContext = () => useContext(AppContext);
