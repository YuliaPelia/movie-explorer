import { Component } from "react";
import styles from "./ModalWindow.module.css";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { FaStar } from "react-icons/fa";
import breakIcon from "../../assets/images/brokenimage.png";

export default class ModalCard extends Component {
  render() {
    const { title, overview, type, release, genres, vote_average, image } =
      this.props;
    return (
      <div className={styles.backdrop}>
        <div className={styles.modal}>
          {image && (
            <img
              className={styles.image}
              src={image}
              alt={title}
              onError={(e) => {
                e.currentTarget.src = breakIcon;
              }}
            />
          )}

          <div className={styles.content}>
            {type && (
              <span className={styles.type}>
                {type === "cartoon" ? "мультфільм" : "фільм"}
              </span>
            )}
            {title && <h3 className={styles.title}>{title}</h3>}
            <div className={styles.meta}>
              {vote_average && (
                <span className={styles.vote_average}>
                  <FaStar className={styles.star} />
                  {vote_average.toFixed(1)}
                </span>
              )}
              {release && <span className={styles.release}>{release}</span>}
            </div>

            <ul className={styles.genres}>
              {genres &&
                genres.map((item, index) => (
                  <li key={index} className={styles.genres}>
                    {item.name}
                  </li>
                ))}
            </ul>

            <p className={styles.description}>
              {overview ? overview : "На даний момент опису немає"}
            </p>
          </div>

          <button className={styles.close} onClick={this.props.onClose}>
            <IoMdCloseCircleOutline />
          </button>
        </div>
      </div>
    );
  }
}
