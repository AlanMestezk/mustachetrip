import Image from "next/image";
import Link from "next/link";
import styles from "./HeroSection.module.scss";

export default function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.container}>

        <span className={`${styles.sparkle} ${styles.sparkleStart}`} aria-hidden="true">
          <svg viewBox="0 0 40 40">
            <path d="M20 3v10M5 15l9 4M34 8l-6 9" />
          </svg>
        </span>

        <span className={`${styles.sparkle} ${styles.sparkleEnd}`} aria-hidden="true">
          <svg viewBox="0 0 40 40">
            <path d="M20 3v10M5 15l9 4M34 8l-6 9" />
          </svg>
        </span>
        <div className={styles.content}>
  
          <h1 className={styles.title} id="hero-title">
            <span>Descubra lugares que</span>
            <span>combinam com você</span>
          </h1>

          <p className={styles.description}>
            Encontre cafés, parques e cantinhos especiais para sua próxima aventura.
          </p>

          <Link className={styles.button} href="#como-funciona">
            Conheça a plataforma
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className={styles.imageWrapper}>
          <Image
            className={styles.image}
            src="/places.png"
            alt="Exemplos de lugares para conhecer"
            width={1200}
            height={900}
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}