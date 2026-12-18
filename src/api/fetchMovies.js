import brokenIcon from "../assets/images/brokenimage.png";
const TOKEN = process.env.REACT_APP_TMDB_TOKEN;
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";
const API_URL = "https://api.themoviedb.org/3/";

const request = async function (endpoint, params) {
  const query = new URLSearchParams(params);
  try {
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
  } catch (err) {
    throw new Error(`TMDB відповів ${err}`);
  }
};

const makeMovieFormat = (movie, genres) => {
  return {
    ...movie,
    image: movie.backdrop_path
      ? `${IMAGE_URL}${movie.backdrop_path}`
      : brokenIcon,
    release: new Date(movie.release_date).getFullYear(),
    genres: genres.filter((genre) => movie.genre_ids.includes(genre.id)),
  };
};

export const getPopularMovie = async () => {
  const [movies, genresList] = await Promise.all([
    request("movie/popular", { language: "uk-UA", page: 1 }),
    request("genre/movie/list", { language: "uk-UA" }),
  ]);
  return movies.results.map((movie) =>
    makeMovieFormat(movie, genresList.genres),
  );
};

export const getAllMovies = async () => {
  const [movies, genresList] = await Promise.all([
    request("discover/movie", { language: "uk-UA", page: 1 }),
    request("genre/movie/list", { language: "uk-UA" }),
  ]);
  return movies.results.map((movie) =>
    makeMovieFormat(movie, genresList.genres),
  );
};

export const searchMovies = async (searchQuery) => {
  const [movies, genresList] = await Promise.all([
    request("search/movie", { language: "uk-UA", page: 1, query: searchQuery }),
    request("genre/movie/list", { language: "uk-UA" }),
  ]);
  return movies.results.map((movie) =>
    makeMovieFormat(movie, genresList.genres),
  );
};
