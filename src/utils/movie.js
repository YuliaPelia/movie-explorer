import brokenImage from "../assets/images/brokenimage.png";

export const handleImageError = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = brokenImage;
};

export const formatGenres = (genres = []) =>
  genres.map((genre) => genre.name).join(", ");

// 0 або відсутній рейтинг означає, що фільм ще ніхто не оцінив
export const formatRating = (rating) => (rating ? rating.toFixed(1) : "–");
