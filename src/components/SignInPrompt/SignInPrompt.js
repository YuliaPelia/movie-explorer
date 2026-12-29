import styles from "./SignInPrompt.module.css";

export default function SignInPrompt({ onSignIn, onRegister }) {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Make it your own</h2>
      <p className={styles.text}>
        Sign in to save favorites and add movies that aren't in the catalog.
      </p>
      <div className={styles.actions}>
        <button
          className="button button-primary"
          type="button"
          onClick={onSignIn}
        >
          Sign in
        </button>
        <button className="button" type="button" onClick={onRegister}>
          Create account
        </button>
      </div>
    </div>
  );
}
