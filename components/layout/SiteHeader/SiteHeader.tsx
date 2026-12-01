import Image from "next/image";
import Link from "next/link";
import styles from "./SiteHeader.module.scss";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo} aria-label="Mustache Trip — início">
          <Image
            src="/MustacheTrip.png"
            alt="Mustache Trip"
            width={220}
            height={64}
            priority
          />
        </Link>

        <nav className={styles.actions} aria-label="Acesso à conta">
          <Link href="/login" className={styles.login}>
            Entrar
          </Link>
          <Link href="/register" className={styles.register}>
            Registrar
          </Link>
        </nav>
      </div>
    </header>
  );
}
