import { Component } from "react";
import Hero from "../Hero/Hero";
import TrailerModal from "../TrailerModal/TrailerModal";
import { getPopularMovies } from "../../api/fetchMovies";

const CHANGE_INTERVAL = 10000;

export default class FeaturedMovie extends Component {
  state = {
    movies: [],
    randomMovie: null,
    isTrailerOpen: false,
  };

  componentDidMount() {
    this.loadMovies();
    this.timerId = setInterval(this.showRandomMovie, CHANGE_INTERVAL);
  }

  componentWillUnmount() {
    clearInterval(this.timerId);
  }

  loadMovies = async () => {
    try {
      const movies = await getPopularMovies();
      this.setState(
        { movies: movies.filter((movie) => movie.backdrop) },
        this.showRandomMovie,
      );
    } catch (err) {
      // Без банера сторінка працює, помилку покаже список фільмів
      console.error(err);
    } finally {
      this.props.onReady();
    }
  };

  showRandomMovie = () => {
    this.setState(({ movies, randomMovie, isTrailerOpen }) => {
      // Не змінюємо фільм, поки користувач дивиться трейлер
      if (isTrailerOpen) return null;
      const others = movies.filter((movie) => movie.id !== randomMovie?.id);
      if (others.length === 0) return null;
      return { randomMovie: others[Math.floor(Math.random() * others.length)] };
    });
  };

  openTrailer = () => {
    this.setState({ isTrailerOpen: true });
  };

  closeTrailer = () => {
    this.setState({ isTrailerOpen: false });
  };

  render() {
    const { randomMovie, isTrailerOpen } = this.state;
    const { favoriteIds, onToggleFavorite } = this.props;

    return (
      <>
        <Hero
          movie={randomMovie}
          isFavorite={favoriteIds.includes(randomMovie?.id)}
          onToggleFavorite={onToggleFavorite}
          onWatchTrailer={this.openTrailer}
        />
        {isTrailerOpen && (
          <TrailerModal movie={randomMovie} onClose={this.closeTrailer} />
        )}
      </>
    );
  }
}
