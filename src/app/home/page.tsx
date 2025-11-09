import styles from "./page.module.css";

import Image from "next/image";

export default function HomePage() {
  return (
    <main className={styles.homePage}>
      <section className={styles.welcome}>
        <Image
          src="/logo.png"
          alt="Logo da empresa"
          width={256}
          height={256}
          priority
          className={styles.logo}
        />
      </section>
      <div className={styles.layout}>
        <section className={styles.section}></section>
        <section className={styles.section}></section>
      </div>
    </main>
  );
}
