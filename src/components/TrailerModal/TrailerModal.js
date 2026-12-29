import { Component } from "react";
import Modal from "../Modal/Modal";
import { getTrailer } from "../../api/fetchMovies";
import styles from "./TrailerModal.module.css";

export default class TrailerModal extends Component {
  state = {
    trailer: null,
    isLoading: true,
    error: false,
  };

  componentDidMount() {
    this.loadTrailer();
  }

  loadTrailer = async () => {
    this.setState({ isLoading: true, error: false });
    try {
      const trailer = await getTrailer(this.props.movie.id);
      this.setState({ trailer, isLoading: false });
    } catch (err) {
      console.error(err);
      this.setState({ error: true, isLoading: false });
    }
  };

  renderPlayer() {
    const { title } = this.props.movie;
    const { trailer, isLoading, error } = this.state;

    if (isLoading) {
      return <p role="status">Loading trailer…</p>;
    }
    if (error) {
      return (
        <div className={styles.notice} role="alert">
          <p>The trailer didn't load. Check your connection and try again.</p>
          <button className="button" type="button" onClick={this.loadTrailer}>
            Try again
          </button>
        </div>
      );
    }
    if (!trailer) {
      const query = encodeURIComponent(`${title} трейлер`);
      return (
        <div className={styles.notice} role="status">
          <p>There is no trailer for this movie yet.</p>
          <a
            className="button"
            href={`https://www.youtube.com/results?search_query=${query}`}
            target="_blank"
            rel="noreferrer"
          >
            Search on YouTube
          </a>
        </div>
      );
    }
    return (
      <iframe
        className={styles.video}
        src={`https://www.youtube-nocookie.com/embed/${trailer.key}?autoplay=1&rel=0`}
        title={trailer.name}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        // Без referrer YouTube відмовляється програвати вбудоване відео
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  }

  render() {
    const { movie, onClose } = this.props;

    return (
      <Modal titleId="trailer-title" size="wide" onClose={onClose}>
        <h2 id="trailer-title" className={styles.title}>
          {movie.title}
        </h2>
        <div className={styles.player}>{this.renderPlayer()}</div>
      </Modal>
    );
  }
}
