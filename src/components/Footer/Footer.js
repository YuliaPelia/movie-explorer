import { navLinks } from "../../constants/navLinks";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <a href="/" className={styles.logo}>
          Movie<span>Explorer</span>
        </a>
        <nav aria-label="Footer">
          <ul className={styles.menu}>
            {navLinks.map(({ href, text }) => (
              <li key={href}>
                <a className={styles.link} href={href}>
                  {text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {/* Цей текст вимагають умови використання TMDB API */}
        <p className={styles.credits}>
          This product uses the{" "}
          <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer">
            TMDB
          </a>{" "}
          API but is not endorsed or certified by TMDB.
        </p>
        <p className={styles.copyright}>
          © {new Date().getFullYear()} MovieExplorer
        </p>
      </div>
    </footer>
  );
}
