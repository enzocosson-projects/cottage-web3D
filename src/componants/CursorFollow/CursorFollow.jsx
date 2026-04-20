import { useState, useEffect } from "react";
import styles from "./CursorFollow.module.scss";
import { useAppContext } from "../../Context";

const CursorFollow = () => {
  const { isHover } = useAppContext();
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      className={`${styles.cursor} ${isHover ? styles.cursorHover : ""}`}
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
    />
  );
};

export default CursorFollow;
