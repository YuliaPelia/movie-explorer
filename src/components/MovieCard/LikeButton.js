import { FaHeart } from "react-icons/fa";
import styles from "./MovieCard.module.css";

export default function LikeButton({ title, isLiked, onClick }) {
  return (
    <button
      className={styles.favorite}
      type="button"
      aria-pressed={isLiked}
      aria-label={`Favorite: ${title}`}
      onClick={onClick}
    >
      <FaHeart aria-hidden="true" />
    </button>
  );
}
