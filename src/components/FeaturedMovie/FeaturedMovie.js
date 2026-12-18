import { Component } from "react";
import Hero from "../Hero/Hero";
import { getPopularMovie } from "../../api/fetchMovies";

export default class FeaturedMovie extends Component {
  state = {
    movies: [],
    randomMovie: null,
  };

  async componentDidMount() {
    const movies = await getPopularMovie();
    const randomMovie = movies[Math.floor(Math.random() * movies.length)];

    this.setState({ movies, randomMovie });

    this.timerId = setInterval(() => {
      const { movies } = this.state;
      if (movies.length === 0) return;
      this.setState({
        randomMovie: movies[Math.floor(Math.random() * movies.length)],
      });
    }, 10000);
  }
  render() {
    console.log(this.state.randomMovie);

    return (
      <>
        <Hero movie={this.state.randomMovie} />
      </>
    );
  }
}
