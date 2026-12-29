import { FaStar } from "react-icons/fa";
import LikeButton from "./LikeButton";
import {
  formatGenres,
  formatRating,
  handleImageError,
} from "../../utils/movie";
import styles from "./MovieCard.module.css";

const POPULAR_RATING = 7.5;

export default function MovieCard({
  movie,
  isFavorite,
  onToggleFavorite,
  onOpenMovie,
}) {
  const { title, image, vote_average, release, genres } = movie;

  return (
    <li className={styles.card}>
      <div className={styles.poster}>
        <img
          className={styles.image}
          src={image}
          alt=""
          loading="lazy"
          onError={handleImageError}
        />
        <div className={styles.tabs}>
          {vote_average >= POPULAR_RATING && (
            <span className={styles.popular}>Popular</span>
          )}
          {release >= new Date().getFullYear() && (
            <span className={styles.new}>New</span>
          )}
        </div>
      </div>

      <h3 className={styles.title}>
        {/* Кнопка розтягнута на всю картку через ::after */}
        <button
          className={styles.open}
          type="button"
          onClick={() => onOpenMovie(movie)}
        >
          {title}
        </button>
      </h3>
      <div className={styles.meta}>
        <span className={styles.rating}>
          <FaStar className={styles.star} aria-label="Rating" />
          {formatRating(vote_average)}
        </span>
        <span className={styles.genres}>{formatGenres(genres)}</span>
      </div>

      <LikeButton
        title={title}
        isLiked={isFavorite}
        onClick={() => onToggleFavorite(movie)}
      />
    </li>
  );
}
