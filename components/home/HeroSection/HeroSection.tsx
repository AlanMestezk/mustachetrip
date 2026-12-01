import styles from "./HeroSection.module.scss";

export default function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <p className={styles.eyebrow}>Mustache Trip</p>
      <h1 className={styles.title} id="hero-title">
        Descubra lugares que combinam com você
      </h1>
      <p className={styles.description}>
        Encontre cafés, parques e cantinhos especiais para sua próxima aventura.
      </p>
    </section>
  );
}
