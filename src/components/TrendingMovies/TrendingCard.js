import { FaStar } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";
import {
  formatGenres,
  formatRating,
  handleImageError,
} from "../../utils/movie";
import styles from "./TrendingMovies.module.css";

export default function TrendingCard({ movie, onOpenMovie }) {
  const { title, image, vote_average, release, genres, overview } = movie;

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
        {release >= new Date().getFullYear() && (
          <span className={styles.new}>New</span>
        )}
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.meta}>
          <span className={styles.rating}>
            <FaStar className={styles.star} aria-label="Rating" />
            {formatRating(vote_average)}
          </span>
          {release && <span>{release}</span>}
          <span className={styles.genres}>{formatGenres(genres)}</span>
        </div>
        <p className={styles.description}>
          {overview || "This movie has no description yet."}
        </p>
        {/* Кнопка розтягнута на всю картку через ::after */}
        <button
          className={styles.open}
          type="button"
          aria-label={`View details: ${title}`}
          onClick={() => onOpenMovie(movie)}
        >
          View details
          <FaArrowRight aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}
