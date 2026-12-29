import styles from "./SearchInput.module.css";

export default function SearchInput({ value, onChange }) {
  return (
    <input
      className={styles.search}
      type="search"
      aria-label="Search movies"
      placeholder="Search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
