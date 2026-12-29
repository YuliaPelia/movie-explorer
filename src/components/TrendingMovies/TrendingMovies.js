import { Component } from "react";
import SectionMovies from "../SectionMovies/SectionMovies";
import ModalWindow from "../ModalCard/ModalWindow";
import TrendingCard from "./TrendingCard";
import { getTrendingMovies } from "../../api/fetchMovies";
import styles from "./TrendingMovies.module.css";

const MOVIES_COUNT = 3;

export default class TrendingMovies extends Component {
  state = {
    movies: [],
    selectedMovie: null,
    isLoading: true,
    error: false,
  };

  componentDidMount() {
    this.loadMovies();
  }

  loadMovies = async () => {
    this.setState({ isLoading: true, error: false });
    try {
      const movies = await getTrendingMovies();
      this.setState({
        movies: movies.slice(0, MOVIES_COUNT),
        isLoading: false,
      });
    } catch (err) {
      console.error(err);
      this.setState({ error: true, isLoading: false });
    }
  };

  openModal = (movie) => {
    this.setState({ selectedMovie: movie });
  };

  closeModal = () => {
    this.setState({ selectedMovie: null });
  };

  renderMovies() {
    const { movies, isLoading, error } = this.state;

    if (error) {
      return (
        <div className="message" role="alert">
          <p>
            Trending movies didn't load. Check your connection and try again.
          </p>
          <button className="button" type="button" onClick={this.loadMovies}>
            Try again
          </button>
        </div>
      );
    }
    if (isLoading) {
      return (
        <p className="message" role="status">
          Loading movies…
        </p>
      );
    }
    return (
      <ul className={styles.list}>
        {movies.map((movie) => (
          <TrendingCard
            key={movie.id}
            movie={movie}
            onOpenMovie={this.openModal}
          />
        ))}
      </ul>
    );
  }

  render() {
    const { selectedMovie } = this.state;

    return (
      <SectionMovies id="trending" icon="🔥" title="Trending now" divided>
        {this.renderMovies()}
        {selectedMovie && (
          <ModalWindow movie={selectedMovie} onClose={this.closeModal} />
        )}
      </SectionMovies>
    );
  }
}
