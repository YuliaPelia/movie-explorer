import { Component } from "react";
import { FaPlay, FaStar, FaTrash } from "react-icons/fa";
import FavoriteButton from "../FavoriteButton/FavoriteButton";
import Modal from "../Modal/Modal";
import TrailerModal from "../TrailerModal/TrailerModal";
import { formatRating, handleImageError } from "../../utils/movie";
import styles from "./ModalWindow.module.css";

export default class ModalWindow extends Component {
  state = {
    isTrailerOpen: false,
  };

  openTrailer = () => {
    this.setState({ isTrailerOpen: true });
  };

  closeTrailer = () => {
    this.setState({ isTrailerOpen: false });
  };

  render() {
    const { movie, isFavorite, onToggleFavorite, onDelete, onClose } =
      this.props;
    const { title, overview, release, genres, vote_average, image, isCustom } =
      movie;

    return (
      <>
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

              <div className={styles.actions}>
                {/* Доданих вручну фільмів немає в TMDB, тож немає і трейлера */}
                {!isCustom && (
                  <button
                    className="button button-primary"
                    type="button"
                    onClick={this.openTrailer}
                  >
                    <FaPlay aria-hidden="true" />
                    Watch trailer
                  </button>
                )}
                <FavoriteButton
                  isFavorite={isFavorite}
                  onClick={() => onToggleFavorite(movie)}
                />
                {isCustom && (
                  <button
                    className="button"
                    type="button"
                    onClick={() => onDelete(movie)}
                  >
                    <FaTrash aria-hidden="true" />
                    Delete movie
                  </button>
                )}
              </div>
            </div>
          </div>
        </Modal>
        {this.state.isTrailerOpen && (
          <TrailerModal movie={movie} onClose={this.closeTrailer} />
        )}
      </>
    );
  }
}
