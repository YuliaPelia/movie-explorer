import { Component } from "react";

export default class AddMovieForm extends Component {
  handleSubmit = (e) => {
    e.preventDefault();
    // console.log(e.currentTarget.elements);
    const { name, year, genre, rating } = e.currentTarget.elements;
    const movieName = name.value.trim();
    const movieYear = Number(year.value);
    const movieGenre = genre.value.trim();
    const movieRating = +rating.value;

    console.log(movieName, movieYear, movieGenre, movieRating);

    const { handleAddMovie } = this.props;

    handleAddMovie({ name: movieName, release: movieYear, movieGenre, movieRating });
  };
  render() {
    const currentYear = new Date().getFullYear();
    return (
      <form onSubmit={this.handleSubmit}>
        <h3>Add Movie</h3>
        <label htmlFor="">
          Movie Name{" "}
          <input name="name" type="text" placeholder="Interstellar" />
        </label>
        <label htmlFor="">
          Year{" "}
          <input
            name="year"
            type="year"
            placeholder="Interstellar"
            min={1900}
            max={currentYear}
          />
        </label>
        <label htmlFor="">
          Genre <input name="genre" type="text" placeholder="Sci-Fi, Drama" />
        </label>

        <label htmlFor="">
          Rating{" "}
          <input
            type="number"
            name="rating"
            placeholder="Interstellar"
            min={1}
            max={5}
          />
        </label>
        <button type="submit">Add movie</button>
      </form>
    );
  }
}
