import Profile from "../Profile/Profile";
import styles from "./UserDetails.module.css";

export default function UserDetails({ account, favoritesCount }) {
  return (
    <div className={styles.card}>
      <Profile name={account.name} online={account.online} />
      <p className={styles.status}>{account.status}</p>
      <dl className={styles.stats}>
        <div>
          <dt>Watched</dt>
          <dd>{account.watchedMovies}</dd>
        </div>
        <div>
          <dt>Favorites</dt>
          <dd>{favoritesCount}</dd>
        </div>
      </dl>
    </div>
  );
}
