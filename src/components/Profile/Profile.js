import styles from "./Profile.module.css";

export default function Profile({ name, online }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.profile} aria-hidden="true">
        {name.slice(0, 1)}
        {online && <span className={styles.onlineDot}></span>}
      </div>
      <span className={styles.name}>{name}</span>
    </div>
  );
}
