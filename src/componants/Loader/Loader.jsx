import { useEffect, useState } from "react";
import styles from "./Loader.module.scss";

const Loader = () => {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      if (progress < 100) {
        setProgress((prevProgress) => prevProgress + 1);
      } else {
        setIsLoading(false);
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [progress]);

  return (
    <div
      className={
        isLoading ? styles.loader : `${styles.loader} ${styles.loaded}`
      }
    >
      <div className={styles.container__svg}>
        <img
          className={styles.img__1}
          style={{ "--i": 3 }}
          src="/images/Loader/bg-dark-green.webp"
          alt=""
        />
        <img
          className={styles.img__1}
          style={{ "--i": 2 }}
          src="/images/Loader/bg-green.webp"
          alt=""
        />
        <img
          className={styles.img__1}
          style={{ "--i": 1 }}
          src="/images/Loader/bg-white.webp"
          alt=""
        />
      </div>
      <div className={styles.left__side}></div>
      <div className={styles.right__side}></div>{" "}
      <div
        className={
          isLoading ? styles.illu : `${styles.illu} ${styles.illu__active}`
        }
      >
        <img src="images/logo.webp" alt="" />
        <span className={styles.progress}>{progress}%</span>
      </div>
    </div>
  );
};

export default Loader;
