import styles from "./Header.module.css";

const links = [
  { href: "#home", text: "Home" },
  { href: "#movies", text: "Movies" },
  { href: "#favorites", text: "Favorites" },
];

export default function Header({ children }) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.container}`}>
        <a href="/" className={styles.logo}>
          Movie<span>Explorer</span>
        </a>
        <nav className={styles.nav} aria-label="Main">
          <ul className={styles.menu}>
            {links.map(({ href, text }) => (
              <li key={href}>
                <a className={styles.link} href={href}>
                  {text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.tools}>{children}</div>
      </div>
    </header>
  );
}
