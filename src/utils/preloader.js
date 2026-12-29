const FADE_DURATION = 300; // як transition у стилях прелоадера в index.html

// Розмітка прелоадера лежить у public/index.html, щоб його було видно ще до React
export const hidePreloader = () => {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;

  preloader.classList.add("is-hidden");
  setTimeout(() => preloader.remove(), FADE_DURATION);
};
