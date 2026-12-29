import React, { Component } from "react";
import { IoMdClose, IoMdMenu } from "react-icons/io";
import { navLinks } from "../../constants/navLinks";
import styles from "./Header.module.css";

export default class Header extends Component {
  headerRef = React.createRef();
  menuButtonRef = React.createRef();

  state = {
    isMenuOpen: false,
  };

  componentDidMount() {
    document.addEventListener("keydown", this.handleKeyDown);
    document.addEventListener("pointerdown", this.handlePointerDown);
  }

  componentWillUnmount() {
    document.removeEventListener("keydown", this.handleKeyDown);
    document.removeEventListener("pointerdown", this.handlePointerDown);
  }

  handleKeyDown = (e) => {
    if (e.key === "Escape" && this.state.isMenuOpen) {
      this.closeMenu();
      this.menuButtonRef.current.focus();
    }
  };

  // Дотик поза шапкою закриває меню
  handlePointerDown = (e) => {
    if (this.state.isMenuOpen && !this.headerRef.current.contains(e.target)) {
      this.closeMenu();
    }
  };

  toggleMenu = () => {
    this.setState(({ isMenuOpen }) => ({ isMenuOpen: !isMenuOpen }));
  };

  closeMenu = () => {
    this.setState({ isMenuOpen: false });
  };

  render() {
    const { isMenuOpen } = this.state;
    const { account, children } = this.props;

    return (
      <header ref={this.headerRef} className={styles.header}>
        <div className={`container ${styles.container}`}>
          <a href="/" className={styles.logo}>
            Movie<span>Explorer</span>
          </a>
          <div className={styles.tools}>
            {children}
            <div className={styles.accountDesktop}>{account}</div>
          </div>
          <button
            ref={this.menuButtonRef}
            className={styles.menuButton}
            type="button"
            aria-label="Menu"
            aria-expanded={isMenuOpen}
            aria-controls="main-menu"
            onClick={this.toggleMenu}
          >
            {isMenuOpen ? (
              <IoMdClose aria-hidden="true" />
            ) : (
              <IoMdMenu aria-hidden="true" />
            )}
          </button>
          <nav
            id="main-menu"
            className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ""}`}
            aria-label="Main"
          >
            <ul className={styles.menu}>
              {navLinks.map(({ href, text }) => (
                <li key={href}>
                  <a
                    className={styles.link}
                    href={href}
                    onClick={this.closeMenu}
                  >
                    {text}
                  </a>
                </li>
              ))}
            </ul>
            {/* Будь-яка дія з акаунтом закриває мобільне меню */}
            <div className={styles.accountMobile} onClick={this.closeMenu}>
              {account}
            </div>
          </nav>
        </div>
      </header>
    );
  }
}
