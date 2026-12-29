import React, { Component } from "react";
import debounce from "lodash/debounce";

import { hidePreloader } from "./utils/preloader";
import Header from "./components/Header/Header";
import Profile from "./components/Profile/Profile";
import SearchInput from "./components/SearchInput/SearchInput";
import FeaturedMovie from "./components/FeaturedMovie/FeaturedMovie";
import SectionMovies from "./components/SectionMovies/SectionMovies";
import MovieList from "./components/MovieList/MovieList";
import TrendingMovies from "./components/TrendingMovies/TrendingMovies";
import UserDetails from "./components/UserDetails/UserDetails";
import AddMovieForm from "./components/Forms/AddMovieForm";
import Footer from "./components/Footer/Footer";
import { getAllMovies, searchMovies } from "./api/fetchMovies";

import "./css/style.css";

const SEARCH_DELAY = 400;
const PRELOADER_TIMEOUT = 8000;

class App extends Component {
  moviesRef = React.createRef();
  readyParts = new Set();

  //? Коли ми будемо оновлювати стан -- буде відбуватися ререндер з актуальними змінами
  state = {
    account: {
      name: "Alex",
      online: true,
      watchedMovies: 12,
      status: "Movie lover",
    },
    movies: [],
    searchQuery: "",
    searchResults: null, // null означає, що пошук не активний
    favoriteMovies: [],
    isLoading: true,
    error: false,
  };

  componentDidMount() {
    this.loadMovies();
    // Якщо мережа дуже повільна, не тримаємо користувача на прелоадері
    this.preloaderTimerId = setTimeout(hidePreloader, PRELOADER_TIMEOUT);
  }

  componentWillUnmount() {
    this.debouncedSearch.cancel();
    clearTimeout(this.preloaderTimerId);
  }

  // Прелоадер зникає, коли завантажились (або впали з помилкою) обидві частини
  markReady = (part) => {
    this.readyParts.add(part);
    if (this.readyParts.has("hero") && this.readyParts.has("movies")) {
      hidePreloader();
    }
  };

  handleHeroReady = () => {
    this.markReady("hero");
  };

  loadMovies = async () => {
    this.setState({ isLoading: true, error: false });
    try {
      const movies = await getAllMovies();
      this.setState({ movies, isLoading: false });
    } catch (err) {
      console.error(err);
      this.setState({ error: true, isLoading: false });
    } finally {
      this.markReady("movies");
    }
  };

  runSearch = async (query) => {
    // Поки чекали на відповідь, користувач міг змінити запит
    const isOutdated = () => this.state.searchQuery.trim() !== query;

    this.setState({ isLoading: true, error: false });
    try {
      const searchResults = await searchMovies(query);
      if (isOutdated()) return;
      this.setState({ searchResults, isLoading: false }, this.scrollToMovies);
    } catch (err) {
      if (isOutdated()) return;
      console.error(err);
      this.setState({ error: true, isLoading: false });
    }
  };

  debouncedSearch = debounce(this.runSearch, SEARCH_DELAY);

  handleSearchChange = (searchQuery) => {
    this.setState({ searchQuery });

    const query = searchQuery.trim();
    if (query) {
      this.debouncedSearch(query);
    } else {
      this.resetSearch();
    }
  };

  resetSearch = () => {
    this.debouncedSearch.cancel();
    this.setState({ searchQuery: "", searchResults: null });
    if (this.state.movies.length === 0) {
      this.loadMovies();
    } else {
      this.setState({ isLoading: false, error: false });
    }
  };

  handleRetry = () => {
    const query = this.state.searchQuery.trim();
    if (query) {
      this.runSearch(query);
    } else {
      this.loadMovies();
    }
  };

  scrollToMovies = () => {
    // Плавна прокрутка збивається, коли висота списку змінюється на ходу
    this.moviesRef.current?.scrollIntoView({
      behavior: "instant",
      block: "start",
    });
  };

  toggleFavorite = (movie) => {
    this.setState(({ favoriteMovies }) => {
      const isFavorite = favoriteMovies.some(({ id }) => id === movie.id);
      return {
        favoriteMovies: isFavorite
          ? favoriteMovies.filter(({ id }) => id !== movie.id)
          : [...favoriteMovies, movie],
      };
    });
  };

  handleAddMovie = (movie) => {
    this.debouncedSearch.cancel();
    this.setState(
      ({ movies }) => ({
        movies: [movie, ...movies],
        searchQuery: "",
        searchResults: null,
        isLoading: false,
        error: false,
      }),
      this.scrollToMovies,
    );
  };

  renderMovies(favoriteIds) {
    const { movies, searchResults, isLoading, error } = this.state;
    const visibleMovies = searchResults ?? movies;

    if (error) {
      return (
        <div className="message" role="alert">
          <p>Movies didn't load. Check your connection and try again.</p>
          <button className="button" type="button" onClick={this.handleRetry}>
            Try again
          </button>
        </div>
      );
    }
    if (isLoading && visibleMovies.length === 0) {
      return (
        <p className="message" role="status">
          Loading movies…
        </p>
      );
    }
    if (visibleMovies.length === 0) {
      return (
        <p className="message" role="status">
          Nothing found. Check the spelling or try another title.
        </p>
      );
    }
    return (
      <MovieList
        movies={visibleMovies}
        favoriteIds={favoriteIds}
        onToggleFavorite={this.toggleFavorite}
      />
    );
  }

  render() {
    const { account, searchQuery, searchResults, favoriteMovies } = this.state;
    const favoriteIds = favoriteMovies.map((movie) => movie.id);

    return (
      <>
        <Header>
          <SearchInput value={searchQuery} onChange={this.handleSearchChange} />
          <Profile name={account.name} online={account.online} />
        </Header>

        <main>
          <FeaturedMovie
            favoriteIds={favoriteIds}
            onToggleFavorite={this.toggleFavorite}
            onReady={this.handleHeroReady}
          />

          <SectionMovies
            id="movies"
            sectionRef={this.moviesRef}
            title={searchResults ? "Search results" : "Popular movies"}
          >
            {this.renderMovies(favoriteIds)}
          </SectionMovies>

          <SectionMovies
            id="favorites"
            title="Favorites"
            description="Movies you've saved for later"
          >
            {favoriteMovies.length > 0 ? (
              <MovieList
                movies={favoriteMovies}
                favoriteIds={favoriteIds}
                onToggleFavorite={this.toggleFavorite}
              />
            ) : (
              <p className="message">
                Press the heart on any movie to save it here.
              </p>
            )}
          </SectionMovies>

          <TrendingMovies />

          <section className="section">
            <div className="container split">
              <UserDetails
                account={account}
                favoritesCount={favoriteMovies.length}
              />
              <AddMovieForm onAddMovie={this.handleAddMovie} />
            </div>
          </section>
        </main>

        <Footer />
      </>
    );
  }
}

export default App;
