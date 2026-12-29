import brokenImage from "../assets/images/brokenimage.png";

const TOKEN = process.env.REACT_APP_TMDB_TOKEN;
const API_URL = "https://api.themoviedb.org/3/";
const IMAGE_URL = "https://image.tmdb.org/t/p/";
const LANGUAGE = "uk-UA";

const request = async (endpoint, params) => {
  const query = new URLSearchParams({ language: LANGUAGE, ...params });
  const response = await fetch(`${API_URL}${endpoint}?${query}`, {
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${TOKEN}`,
    },
  });
  if (!response.ok) {
    throw new Error(`TMDB відповів зі статусом ${response.status}`);
  }
  return response.json();
};

// Жанри не змінюються, тому завантажуємо їх один раз
let genresPromise;
const getGenres = () => {
  genresPromise ??= request("genre/movie/list")
    .then((data) => data.genres)
    .catch((err) => {
      genresPromise = undefined; // щоб можна було повторити запит
      throw err;
    });
  return genresPromise;
};

const makeMovieFormat = (movie, genres) => ({
  ...movie,
  image: movie.poster_path
    ? `${IMAGE_URL}w500${movie.poster_path}`
    : brokenImage,
  backdrop: movie.backdrop_path
    ? `${IMAGE_URL}w1280${movie.backdrop_path}`
    : null,
  release: movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : null,
  genres: genres.filter((genre) => movie.genre_ids.includes(genre.id)),
});

// TMDB не віддає сторінки після 500-ї
const MAX_PAGE = 500;

const fetchPage = async (endpoint, params) => {
  const [data, genres] = await Promise.all([
    request(endpoint, { page: 1, ...params }),
    getGenres(),
  ]);
  return {
    movies: data.results.map((movie) => makeMovieFormat(movie, genres)),
    page: data.page,
    hasMore: data.page < Math.min(data.total_pages, MAX_PAGE),
  };
};

const fetchMovies = async (endpoint) => (await fetchPage(endpoint)).movies;

export const getPopularMovies = () => fetchMovies("movie/popular");
export const getTrendingMovies = () => fetchMovies("trending/movie/week");

// Списки з кнопкою "Load more" повертають { movies, page, hasMore }
export const getAllMovies = (page = 1) => fetchPage("discover/movie", { page });
export const searchMovies = (query, page = 1) =>
  fetchPage("search/movie", { query, page });

// Що менше число, то краще відео нам підходить
const getVideoPriority = ({ type, iso_639_1, official }) =>
  (type === "Trailer" ? 0 : 4) +
  (iso_639_1 === "uk" ? 0 : 2) +
  (official ? 0 : 1);

// Повертає найкращий трейлер або тизер, а якщо їх немає -- null
export const getTrailer = async (movieId) => {
  const { results } = await request(`movie/${movieId}/videos`, {
    include_video_language: "uk,en",
  });
  const [trailer = null] = results
    .filter(
      ({ site, type }) =>
        site === "YouTube" && (type === "Trailer" || type === "Teaser"),
    )
    .sort((a, b) => getVideoPriority(a) - getVideoPriority(b));
  return trailer;
};
