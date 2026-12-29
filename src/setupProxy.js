// Create React App сам підключає цей файл під час npm start.
// Так локально працює та сама серверна функція, що й на Vercel.
const tmdb = require("../api/tmdb");

module.exports = (app) => {
  app.use("/api/tmdb", tmdb);
};
