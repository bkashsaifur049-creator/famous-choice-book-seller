import styles from "./Showcase.module.css";

export default function Showcase() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <span className={styles.tag}>আমাদের সম্পর্কে</span>
        <h2 className={styles.title}>
          সেরা পছন্দ, <span>সেরা মান</span>
        </h2>
        <p className={styles.sub}>
          Famous Choice এ আপনি পাবেন নির্ভরযোগ্য সেবা আর মনের মতো সংগ্রহ।
        </p>
      </div>

      <div className={styles.card}>
        <img
          src="cat/famous-saif.jpeg"
          alt="Famous Choice banner"
          className={styles.img}
          loading="lazy"
        />
        <div className={styles.glow} />
      </div>
    </section>
  );
}