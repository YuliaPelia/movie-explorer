import React, { Component } from "react";
import { IoMdClose } from "react-icons/io";
import styles from "./Modal.module.css";

// Спільна основа для всіх модальних вікон: відкриття, закриття, фон
export default class Modal extends Component {
  dialogRef = React.createRef();

  componentDidMount() {
    // showModal сам утримує фокус усередині та закриває вікно на Esc
    if (!this.dialogRef.current.open) {
      this.dialogRef.current.showModal();
    }
  }

  close = () => {
    this.dialogRef.current.close();
  };

  // Safari ще не підтримує closedby="any", тому клік по фону ловимо вручну
  handleClick = (e) => {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    if (e.target !== e.currentTarget) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const isInside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;
    if (!isInside) this.close();
  };

  render() {
    const { titleId, wide, onClose, children } = this.props;

    return (
      <dialog
        ref={this.dialogRef}
        className={wide ? styles.wide : styles.modal}
        closedby="any"
        aria-labelledby={titleId}
        onClose={onClose}
        onClick={this.handleClick}
      >
        {children}
        <button
          className={styles.close}
          type="button"
          aria-label="Close"
          onClick={this.close}
        >
          <IoMdClose aria-hidden="true" />
        </button>
      </dialog>
    );
  }
}
