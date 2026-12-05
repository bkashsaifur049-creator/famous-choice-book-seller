"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Hero.module.css";

export default function Hero() {
  const catRef = useRef(null);
  const [dir, setDir] = useState("center");

  useEffect(() => {
    const update = (x, y) => {
      const cat = catRef.current;
      if (!cat) return;
      const r = cat.getBoundingClientRect();
      const dx = x - (r.left + r.width / 2);
      const dy = y - (r.top + r.height * 0.3);

      if (Math.hypot(dx, dy) < 80) return setDir("center");
      if (dy < 0 && Math.abs(dy) > Math.abs(dx) * 0.8) return setDir("up");
      if (dy > 0 && Math.abs(dy) > Math.abs(dx) * 1.5) return setDir("center");
      setDir(dx > 0 ? "right" : "left");
    };

    const onMouse = (e) => update(e.clientX, e.clientY);
    const onTouch = (e) => update(e.touches[0].clientX, e.touches[0].clientY);

    window.addEventListener("mousemove", onMouse);
    window.addEventListener("touchmove", onTouch);
    return () => {
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("touchmove", onTouch);
    };
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <h2>স্বাগতম, Famous Choice-এ</h2>
        <p>আপনার পছন্দের সেরা সংগ্রহ এক জায়গায়</p>
        <button className={styles.btn}>শপ করুন</button>
      </div>

      <div ref={catRef} className={styles.catBox}>
        <img src="/cat/cat-center.jpeg" alt="" className={`${styles.layer} ${dir === "center" ? styles.on : ""}`} />
        <img src="/cat/cat-right.jpeg" alt="" className={`${styles.layer} ${dir === "right" ? styles.on : ""}`} />
        <img src="/cat/cat-left.jpeg" alt="" className={`${styles.layer} ${styles.flip} ${dir === "left" ? styles.on : ""}`} />
        <img src="/cat/cat-up.jpeg" alt="" className={`${styles.layer} ${dir === "up" ? styles.on : ""}`} />
        <img src="/cat/cat-left.jpeg" alt="" className={`${styles.layer} ${dir === "left" ? styles.on : "left"}`} />
      </div>
    </section>
  );
}