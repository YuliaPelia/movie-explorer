import { FaHeart, FaPlus } from "react-icons/fa";
import styles from "./FavoriteButton.module.css";

export default function FavoriteButton({ isFavorite, onClick }) {
  return (
    <button className="button" type="button" onClick={onClick}>
      {isFavorite ? (
        <FaHeart className={styles.heart} aria-hidden="true" />
      ) : (
        <FaPlus aria-hidden="true" />
      )}
      {isFavorite ? "Remove from favorites" : "Add to favorites"}
    </button>
  );
}
