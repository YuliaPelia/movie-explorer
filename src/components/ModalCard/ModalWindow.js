import { FaStar } from "react-icons/fa";
import Modal from "../Modal/Modal";
import { formatRating, handleImageError } from "../../utils/movie";
import styles from "./ModalWindow.module.css";

export default function ModalWindow({ movie, onClose }) {
  const { title, overview, release, genres, vote_average, image } = movie;

  return (
    <Modal titleId="movie-title" onClose={onClose}>
      <div className={styles.layout}>
        <img
          className={styles.image}
          src={image}
          alt=""
          onError={handleImageError}
        />

        <div className={styles.content}>
          <h2 id="movie-title" className={styles.title}>
            {title}
          </h2>
          <div className={styles.meta}>
            <span className={styles.rating}>
              <FaStar className={styles.star} aria-label="Rating" />
              {formatRating(vote_average)}
            </span>
            {release && <span>{release}</span>}
          </div>

          {genres.length > 0 && (
            <ul className={styles.genres}>
              {genres.map((genre) => (
                <li key={genre.id} className={styles.genre}>
                  {genre.name}
                </li>
              ))}
            </ul>
          )}

          <p className={styles.description}>
            {overview || "This movie has no description yet."}
          </p>
        </div>
      </div>
    </Modal>
  );
}
