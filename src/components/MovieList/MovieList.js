import { Component } from "react";
import MovieCard from "../MovieCard/MovieCard";
import ModalWindow from "../ModalCard/ModalWindow";
import styles from "./MovieList.module.css";

export default class MovieList extends Component {
  state = {
    selectedMovie: null,
  };

  openModal = (movie) => {
    this.setState({ selectedMovie: movie });
  };

  closeModal = () => {
    this.setState({ selectedMovie: null });
  };

  render() {
    const { movies, favoriteIds, onToggleFavorite } = this.props;
    const { selectedMovie } = this.state;

    return (
      <>
        <ul className={styles.list}>
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={favoriteIds.includes(movie.id)}
              onToggleFavorite={onToggleFavorite}
              onOpenMovie={this.openModal}
            />
          ))}
        </ul>
        {selectedMovie && (
          <ModalWindow movie={selectedMovie} onClose={this.closeModal} />
        )}
      </>
    );
  }
}
