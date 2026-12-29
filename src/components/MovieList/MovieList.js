import MovieCard from "../MovieCard/MovieCard";
import styles from "./MovieList.module.css";

export default function MovieList({
  movies,
  favoriteIds,
  onToggleFavorite,
  onOpenMovie,
}) {
  return (
    <ul className={styles.list}>
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isFavorite={favoriteIds.includes(movie.id)}
          onToggleFavorite={onToggleFavorite}
          onOpenMovie={onOpenMovie}
        />
      ))}
    </ul>
  );
}
