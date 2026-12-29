/*
  Посередник між браузером і TMDB. Працює на сервері, тому токен не
  потрапляє в код сайту.
  На Vercel це серверна функція /api/tmdb, а локально її підключає
  src/setupProxy.js.

  Приклад: /api/tmdb?path=movie/popular&language=uk-UA&page=1
*/

const API_URL = "https://api.themoviedb.org/3/";

// Пропускаємо лише те, що потрібно сайту, щоб через нас не ходили куди завгодно
const ALLOWED_PATHS =
  /^(movie\/popular|discover\/movie|trending\/movie\/week|search\/movie|genre\/movie\/list|movie\/\d+\/videos)$/;
const ALLOWED_PARAMS = ["language", "page", "query", "include_video_language"];

module.exports = async (req, res) => {
  const { path } = req.query;

  if (req.method !== "GET") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }
  if (typeof path !== "string" || !ALLOWED_PATHS.test(path)) {
    res.status(400).json({ error: "Unknown path" });
    return;
  }
  if (!process.env.TMDB_TOKEN) {
    console.error("Немає змінної середовища TMDB_TOKEN");
    res.status(500).json({ error: "Server is not configured" });
    return;
  }

  const params = new URLSearchParams();
  ALLOWED_PARAMS.forEach((name) => {
    if (typeof req.query[name] === "string") {
      params.set(name, req.query[name]);
    }
  });

  try {
    const response = await fetch(`${API_URL}${path}?${params}`, {
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
      },
    });
    if (!response.ok) {
      console.error(`TMDB відповів зі статусом ${response.status}`);
      res.status(response.status).json({ error: "TMDB request failed" });
      return;
    }
    const data = await response.json();
    // Vercel 5 хвилин віддає збережену відповідь і не турбує TMDB
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "TMDB is unavailable" });
  }
};
