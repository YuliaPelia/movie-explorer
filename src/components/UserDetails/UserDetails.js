import Profile from "../Profile/Profile";
import styles from "./UserDetails.module.css";

export default function UserDetails({ user, favoritesCount }) {
  return (
    <div className={styles.card}>
      <Profile name={user.name} online />
      <p className={styles.status}>{user.status}</p>
      <dl className={styles.stats}>
        <div>
          <dt>Watched</dt>
          <dd>{user.watchedMovies}</dd>
        </div>
        <div>
          <dt>Favorites</dt>
          <dd>{favoritesCount}</dd>
        </div>
      </dl>
    </div>
  );
}
