import { Component } from "react";
import Modal from "../Modal/Modal";
import {
  AuthError,
  DEMO_CREDENTIALS,
  login,
  register,
} from "../../api/auth";
import styles from "./AuthModal.module.css";

const MIN_PASSWORD_LENGTH = 8;

export default class AuthModal extends Component {
  state = {
    isRegister: this.props.isRegister,
    isPasswordVisible: false,
    isSubmitting: false,
    error: "",
  };

  toggleMode = () => {
    this.setState(({ isRegister }) => ({
      isRegister: !isRegister,
      error: "",
    }));
  };

  togglePassword = () => {
    this.setState(({ isPasswordVisible }) => ({
      isPasswordVisible: !isPasswordVisible,
    }));
  };

  authenticate = async (request, credentials) => {
    if (this.state.isSubmitting) return;

    this.setState({ isSubmitting: true, error: "" });
    try {
      const user = await request(credentials);
      this.props.onSuccess(user);
    } catch (err) {
      if (!(err instanceof AuthError)) console.error(err);
      this.setState({
        isSubmitting: false,
        error:
          err instanceof AuthError
            ? err.message
            : "That didn't work. Try again.",
      });
    }
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const credentials = Object.fromEntries(new FormData(e.currentTarget));
    this.authenticate(this.state.isRegister ? register : login, credentials);
  };

  handleDemoLogin = () => {
    this.authenticate(login, DEMO_CREDENTIALS);
  };

  render() {
    const { reason, onClose } = this.props;
    const { isRegister, isPasswordVisible, isSubmitting, error } = this.state;
    const title = isRegister ? "Create account" : "Sign in";

    return (
      <Modal titleId="auth-title" size="narrow" onClose={onClose}>
        <div className={styles.content}>
          <h2 id="auth-title" className={styles.title}>
            {title}
          </h2>
          {reason && <p className={styles.reason}>{reason}</p>}

          <form className={styles.form} onSubmit={this.handleSubmit}>
            {isRegister && (
              <label className="field">
                Name
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={40}
                  pattern=".*\S.*"
                  title="Enter your name"
                  required
                />
              </label>
            )}
            <label className="field">
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <div className={styles.password}>
              <label className="field">
                {isRegister
                  ? `Password, at least ${MIN_PASSWORD_LENGTH} characters`
                  : "Password"}
                <input
                  name="password"
                  type={isPasswordVisible ? "text" : "password"}
                  autoComplete={
                    isRegister ? "new-password" : "current-password"
                  }
                  minLength={isRegister ? MIN_PASSWORD_LENGTH : undefined}
                  required
                />
              </label>
              <button
                className={styles.textButton}
                type="button"
                aria-pressed={isPasswordVisible}
                onClick={this.togglePassword}
              >
                Show password
              </button>
            </div>

            {error && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}

            <button
              className="button button-primary"
              type="submit"
              aria-disabled={isSubmitting}
            >
              {isSubmitting ? "One moment…" : title}
            </button>
            {!isRegister && (
              <button
                className="button"
                type="button"
                aria-disabled={isSubmitting}
                onClick={this.handleDemoLogin}
              >
                Use demo account
              </button>
            )}
          </form>

          <p className={styles.switch}>
            {isRegister ? "Already have an account?" : "New here?"}{" "}
            <button
              className={styles.textButton}
              type="button"
              onClick={this.toggleMode}
            >
              {isRegister ? "Sign in" : "Create account"}
            </button>
          </p>
          <p className={styles.note}>
            This is a study project. Accounts are stored only in this browser, so
            don't use a real password.
          </p>
        </div>
      </Modal>
    );
  }
}
