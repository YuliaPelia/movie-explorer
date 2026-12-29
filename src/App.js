import React, { Component } from "react";
import debounce from "lodash/debounce";

import Header from "./components/Header/Header";
import AccountMenu from "./components/AccountMenu/AccountMenu";
import AuthModal from "./components/AuthModal/AuthModal";
import SignInPrompt from "./components/SignInPrompt/SignInPrompt";
import SearchInput from "./components/SearchInput/SearchInput";
import FeaturedMovie from "./components/FeaturedMovie/FeaturedMovie";
import SectionMovies from "./components/SectionMovies/SectionMovies";
import MovieList from "./components/MovieList/MovieList";
import ModalWindow from "./components/ModalCard/ModalWindow";
import TrendingMovies from "./components/TrendingMovies/TrendingMovies";
import UserDetails from "./components/UserDetails/UserDetails";
import AddMovieForm from "./components/Forms/AddMovieForm";
import Footer from "./components/Footer/Footer";
import { getAllMovies, searchMovies } from "./api/fetchMovies";
import { getCurrentUser, logout } from "./api/auth";
import { hidePreloader } from "./utils/preloader";
import { loadList, saveItem } from "./utils/storage";

import "./css/style.css";

const SEARCH_DELAY = 400;
const PRELOADER_TIMEOUT = 8000;

// Кожен користувач має власні списки
const getFavoritesKey = (user) => `favoriteMovies:${user.id}`;
const getAddedKey = (user) => `addedMovies:${user.id}`;

const loadUserData = (user) => ({
  user,
  favoriteMovies: user ? loadList(getFavoritesKey(user)) : [],
  addedMovies: user ? loadList(getAddedKey(user)) : [],
});

const mergePages = (current, next) => {
  // Рейтинг у TMDB змінюється, тому фільм може потрапити на дві сторінки
  const ids = new Set(current.movies.map(({ id }) => id));
  return {
    ...current,
    ...next,
    movies: [...current.movies, ...next.movies.filter(({ id }) => !ids.has(id))],
  };
};

class App extends Component {
  moviesRef = React.createRef();
  readyParts = new Set();

  //? Коли ми будемо оновлювати стан -- буде відбуватися ререндер з актуальними змінами
  state = {
    ...loadUserData(getCurrentUser()), // user: null означає гостя
    auth: null, // відкрите вікно входу: { isRegister, reason, movie }
    catalog: { movies: [], page: 0, hasMore: false },
    search: null, // null означає, що пошук не активний
    searchQuery: "",
    selectedMovie: null,
    isLoading: true,
    error: false,
    isLoadingMore: false,
    loadMoreError: false,
  };

  componentDidMount() {
    this.loadMovies();
    // Якщо мережа дуже повільна, не тримаємо користувача на прелоадері
    this.preloaderTimerId = setTimeout(hidePreloader, PRELOADER_TIMEOUT);
  }

  componentDidUpdate(prevProps, prevState) {
    const { user, favoriteMovies, addedMovies } = this.state;
    // Після входу чи виходу списки просто замінились, зберігати нічого
    if (!user || user.id !== prevState.user?.id) return;

    if (prevState.favoriteMovies !== favoriteMovies) {
      saveItem(getFavoritesKey(user), favoriteMovies);
    }
    if (prevState.addedMovies !== addedMovies) {
      saveItem(getAddedKey(user), addedMovies);
    }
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
      const catalog = await getAllMovies();
      this.setState({ catalog, isLoading: false });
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
      const results = await searchMovies(query);
      if (isOutdated()) return;
      this.setState(
        {
          search: { ...results, query },
          isLoading: false,
          loadMoreError: false,
        },
        this.scrollToMovies,
      );
    } catch (err) {
      if (isOutdated()) return;
      console.error(err);
      this.setState({ error: true, isLoading: false });
    }
  };

  loadMore = async () => {
    if (this.state.isLoadingMore) return;

    const listName = this.state.search ? "search" : "catalog";
    const list = this.state[listName];
    // Поки чекали на відповідь, список могли замінити новим пошуком
    const isOutdated = (state) =>
      state[listName] !== list || (listName === "catalog" && state.search);

    this.setState({ isLoadingMore: true, loadMoreError: false });
    try {
      const nextPage =
        listName === "search"
          ? await searchMovies(list.query, list.page + 1)
          : await getAllMovies(list.page + 1);
      this.setState((state) =>
        state[listName] === list
          ? { [listName]: mergePages(list, nextPage) }
          : null,
      );
    } catch (err) {
      console.error(err);
      this.setState((state) =>
        isOutdated(state) ? null : { loadMoreError: true },
      );
    } finally {
      this.setState({ isLoadingMore: false });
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
    this.setState({ searchQuery: "", search: null, loadMoreError: false });
    if (this.state.catalog.movies.length === 0) {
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

  openAuth = (options) => {
    this.setState({ auth: { isRegister: false, ...options } });
  };

  openSignIn = () => {
    this.openAuth();
  };

  openRegister = () => {
    this.openAuth({ isRegister: true });
  };

  closeAuth = () => {
    this.setState({ auth: null });
  };

  handleAuthSuccess = (user) => {
    const data = loadUserData(user);
    // Гість натиснув на серце, тож після входу завершуємо цю дію
    const movie = this.state.auth?.movie;
    if (movie && !data.favoriteMovies.some(({ id }) => id === movie.id)) {
      data.favoriteMovies = [...data.favoriteMovies, movie];
      saveItem(getFavoritesKey(user), data.favoriteMovies);
    }
    this.setState({ ...data, auth: null });
  };

  handleSignOut = () => {
    logout();
    this.setState({ ...loadUserData(null), selectedMovie: null });
  };

  // Авторизація: обране та власні фільми доступні лише користувачам
  toggleFavorite = (movie) => {
    if (!this.state.user) {
      this.openAuth({ reason: `Sign in to save “${movie.title}”.`, movie });
      return;
    }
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
    if (!this.state.user) {
      this.openSignIn();
      return;
    }
    this.resetSearch();
    this.setState(
      ({ addedMovies }) => ({ addedMovies: [movie, ...addedMovies] }),
      this.scrollToMovies,
    );
  };

  handleDeleteMovie = (movie) => {
    if (!this.state.user) return;

    const withoutMovie = (list) => list.filter(({ id }) => id !== movie.id);
    this.setState(({ addedMovies, favoriteMovies }) => ({
      addedMovies: withoutMovie(addedMovies),
      favoriteMovies: withoutMovie(favoriteMovies),
      selectedMovie: null,
    }));
  };

  openMovie = (movie) => {
    this.setState({ selectedMovie: movie });
  };

  closeMovie = () => {
    this.setState({ selectedMovie: null });
  };

  renderMovies(favoriteIds) {
    const {
      catalog,
      search,
      addedMovies,
      isLoading,
      error,
      isLoadingMore,
      loadMoreError,
    } = this.state;
    const visibleMovies = search
      ? search.movies
      : [...addedMovies, ...catalog.movies];
    const { hasMore } = search ?? catalog;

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
      <>
        <MovieList
          movies={visibleMovies}
          favoriteIds={favoriteIds}
          onToggleFavorite={this.toggleFavorite}
          onOpenMovie={this.openMovie}
        />
        {hasMore && (
          <div className="load-more">
            {loadMoreError && (
              <p role="alert">
                More movies didn't load. Check your connection and try again.
              </p>
            )}
            {/* aria-disabled, а не disabled, щоб кнопка не втрачала фокус */}
            <button
              className="button"
              type="button"
              aria-disabled={isLoadingMore}
              onClick={this.loadMore}
            >
              {isLoadingMore ? "Loading…" : "Load more"}
            </button>
          </div>
        )}
      </>
    );
  }

  render() {
    const { user, auth, searchQuery, search, favoriteMovies, selectedMovie } =
      this.state;
    const favoriteIds = favoriteMovies.map((movie) => movie.id);

    return (
      <>
        <Header
          account={
            <AccountMenu
              user={user}
              onSignIn={this.openSignIn}
              onSignOut={this.handleSignOut}
            />
          }
        >
          <SearchInput value={searchQuery} onChange={this.handleSearchChange} />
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
            title={search ? "Search results" : "Popular movies"}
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
                onOpenMovie={this.openMovie}
              />
            ) : (
              <p className="message">
                {user
                  ? "Press the heart on any movie to save it here."
                  : "Sign in, then press the heart on any movie to save it here."}
              </p>
            )}
          </SectionMovies>

          <TrendingMovies onOpenMovie={this.openMovie} />

          <section className="section">
            {user ? (
              <div className="container split">
                <UserDetails
                  user={user}
                  favoritesCount={favoriteMovies.length}
                />
                <AddMovieForm onAddMovie={this.handleAddMovie} />
              </div>
            ) : (
              <div className="container">
                <SignInPrompt
                  onSignIn={this.openSignIn}
                  onRegister={this.openRegister}
                />
              </div>
            )}
          </section>
        </main>

        <Footer />

        {selectedMovie && (
          <ModalWindow
            movie={selectedMovie}
            isFavorite={favoriteIds.includes(selectedMovie.id)}
            onToggleFavorite={this.toggleFavorite}
            onDelete={this.handleDeleteMovie}
            onClose={this.closeMovie}
          />
        )}

        {auth && (
          <AuthModal
            isRegister={auth.isRegister}
            reason={auth.reason}
            onSuccess={this.handleAuthSuccess}
            onClose={this.closeAuth}
          />
        )}
      </>
    );
  }
}

export default App;
