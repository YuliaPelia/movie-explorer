import { FaHeart, FaPlay, FaPlus, FaStar } from "react-icons/fa";
import { formatGenres, formatRating } from "../../utils/movie";
import styles from "./Hero.module.css";

export default function Hero({
  movie,
  isFavorite,
  onToggleFavorite,
  onWatchTrailer,
}) {
  return (
    <section id="home" className={styles.hero}>
      {movie && (
        <>
          <img
            key={movie.id}
            className={styles.backdrop}
            src={movie.backdrop}
            alt=""
          />
          <div className={`container ${styles.content}`}>
            <h1 className={styles.title}>{movie.title}</h1>
            <div className={styles.meta}>
              <span className={styles.rating}>
                <FaStar className={styles.star} aria-label="Rating" />
                {formatRating(movie.vote_average)}
              </span>
              {movie.release && <span>{movie.release}</span>}
              <span>{formatGenres(movie.genres)}</span>
            </div>
            {movie.overview && (
              <p className={styles.description}>{movie.overview}</p>
            )}
            <div className={styles.actions}>
              <button
                className="button button-primary"
                type="button"
                onClick={onWatchTrailer}
              >
                <FaPlay aria-hidden="true" />
                Watch trailer
              </button>
              <button
                className="button"
                type="button"
                onClick={() => onToggleFavorite(movie)}
              >
                {isFavorite ? (
                  <FaHeart className={styles.heart} aria-hidden="true" />
                ) : (
                  <FaPlus aria-hidden="true" />
                )}
                {isFavorite ? "Remove from favorites" : "Add to favorites"}
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
