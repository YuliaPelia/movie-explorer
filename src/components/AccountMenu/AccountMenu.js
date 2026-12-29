import { FaSignOutAlt } from "react-icons/fa";
import Profile from "../Profile/Profile";
import styles from "./AccountMenu.module.css";

export default function AccountMenu({ user, onSignIn, onSignOut }) {
  if (!user) {
    return (
      <button className={styles.signIn} type="button" onClick={onSignIn}>
        Sign in
      </button>
    );
  }
  return (
    <div className={styles.account}>
      <Profile name={user.name} online />
      <button
        className={styles.signOut}
        type="button"
        aria-label="Sign out"
        title="Sign out"
        onClick={onSignOut}
      >
        <FaSignOutAlt aria-hidden="true" />
      </button>
    </div>
  );
}
