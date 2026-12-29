import { Component } from "react";
import brokenImage from "../../assets/images/brokenimage.png";
import styles from "./AddMovieForm.module.css";

export default class AddMovieForm extends Component {
  handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { title, year, genres, rating } = form.elements;

    // Той самий формат, що й у фільмів з API, щоб картка могла їх показати
    this.props.onAddMovie({
      id: Date.now(),
      title: title.value.trim(),
      release: Number(year.value),
      vote_average: Number(rating.value),
      genres: genres.value
        .split(",")
        .map((name) => name.trim())
        .filter(Boolean)
        .map((name, index) => ({ id: index, name })),
      image: brokenImage,
      overview: "",
    });

    form.reset();
  };

  render() {
    const currentYear = new Date().getFullYear();

    return (
      <form className={styles.form} onSubmit={this.handleSubmit}>
        <h2 className={styles.title}>Add a movie</h2>
        <label className={`${styles.field} ${styles.wide}`}>
          Title
          {/* pattern не дає надіслати назву лише з пробілів */}
          <input
            name="title"
            type="text"
            placeholder="Interstellar"
            pattern=".*\S.*"
            title="Enter a movie title"
            autoComplete="off"
            required
          />
        </label>
        <label className={`${styles.field} ${styles.wide}`}>
          Genres, separated by commas
          <input
            name="genres"
            type="text"
            placeholder="Sci-Fi, Drama"
            autoComplete="off"
          />
        </label>
        <label className={styles.field}>
          Year
          <input
            name="year"
            type="number"
            placeholder="2014"
            min={1900}
            max={currentYear}
            required
          />
        </label>
        <label className={styles.field}>
          Rating, 1 to 10
          <input
            name="rating"
            type="number"
            placeholder="8.7"
            min={1}
            max={10}
            step={0.1}
            required
          />
        </label>
        <button className="button button-primary" type="submit">
          Add movie
        </button>
      </form>
    );
  }
}
