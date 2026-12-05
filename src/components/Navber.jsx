import styles from "./Navber.module.css";

export default function Navber() {
  return (
    <>
      <header
        className={styles.navber}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 9999,
          background: "#ffffff",
        }}
      >
        <div className={styles.inner}>
          <div className={styles.location}>
            <span>📍</span>
            <span>Alipur, Nangalkot, Comilla</span>
          </div>

          <h1 className={styles.brand}>
            Famous <span>Choice</span>
          </h1>

          <div className={styles.right}></div>
        </div>
      </header>

      {/* নেভবারের নিচে জায়গা রাখার জন্য */}
      <div style={{ height: "70px" }} />
    </>
  );
}