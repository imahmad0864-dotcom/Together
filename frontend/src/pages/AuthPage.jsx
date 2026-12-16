import { useState } from "react";
import Icon from "../components/Icon";

export default function AuthPage({ mode, onNavigate, onLogin }) {
  const isRegister = mode === "register";
  const [values, setValues] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const update = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
    setStatus({ type: "", message: "" });
  };

  const submit = async (event) => {
    event.preventDefault();
    if (isRegister && values.password !== values.confirmPassword) {
      setStatus({ type: "error", message: "Those passwords do not match. Give it another try." });
      return;
    }

    setLoading(true);
    setStatus({ type: "", message: "" });
    try {
      const response = await fetch(`/api/user/${isRegister ? "signup" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(isRegister ? { name: values.name.trim() } : {}),
          email: values.email.trim(),
          password: values.password,
        }),
      });
      const result = await response.json();
      if (!response.ok || result.error) {
        throw new Error(result.error || "We couldn't complete your request. Please try again.");
      }

      if (!isRegister) {
        if (!result.token || !result.user?._id) {
          throw new Error("The server response did not include a valid sign-in session.");
        }
        onLogin({
          token: result.token,
          user: {
            id: result.user._id,
            name: result.user.name,
            email: result.user.email,
            trader_account: result.user.trader_account || null,
          },
        });
        return;
      }

      setStatus({ type: "success", message: "Your account is ready. You can now sign in." });
      setValues((current) => ({ ...current, password: "", confirmPassword: "" }));
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof TypeError
          ? "Couldn't reach the server. Please try again in a moment."
          : error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-backdrop auth-backdrop-one" />
      <div className="auth-backdrop auth-backdrop-two" />
      <div className="auth-layout">
        <section className="auth-story">
          <div className="eyebrow"><span className="eyebrow-dot" /> TRADE IN SYNC</div>
          <h1>{isRegister ? <>Your next move<br />starts <span>together.</span></> : <>Good to have<br />you <span>back.</span></>}</h1>
          <p>{isRegister
            ? "Create your account and take the first step toward a more considered way to follow the markets."
            : "Pick up where you left off. Your trading journey is right where you left it."}</p>
          <div className="auth-story-note"><Icon name="shield" size={18} /><span>Thoughtful trading. Your choice, always.</span></div>
          <div className="auth-decoration">t<span>.</span></div>
        </section>
        <section className="auth-form-wrap">
          <div className="auth-form-heading">
            <span className="section-kicker">{isRegister ? "GET STARTED" : "WELCOME BACK"}</span>
            <h2>{isRegister ? "Create your account" : "Sign in to Together"}</h2>
            <p>{isRegister ? "A few details and you're on your way." : "Enter your details to sign in."}</p>
          </div>
          <form className="auth-form" onSubmit={submit}>
            {isRegister && (
              <label className="form-field">
                <span>Your name</span>
                <input autoComplete="name" name="name" onChange={update} placeholder="e.g. Jamie Parker" required value={values.name} />
              </label>
            )}
            <label className="form-field">
              <span>Email address</span>
              <input autoComplete="email" name="email" onChange={update} placeholder="you@example.com" required type="email" value={values.email} />
            </label>
            <label className="form-field">
              <span>Password</span>
              <div className="password-input">
                <input
                  autoComplete={isRegister ? "new-password" : "current-password"}
                  minLength={6}
                  name="password"
                  onChange={update}
                  placeholder="At least 6 characters"
                  required
                  type={showPassword ? "text" : "password"}
                  value={values.password}
                />
                <button aria-label={showPassword ? "Hide password" : "Show password"} className="password-toggle" onClick={() => setShowPassword((shown) => !shown)} type="button">
                  <Icon name="eye" size={18} />
                </button>
              </div>
            </label>
            {isRegister && (
              <label className="form-field">
                <span>Confirm password</span>
                <input autoComplete="new-password" minLength={6} name="confirmPassword" onChange={update} placeholder="Enter your password again" required type="password" value={values.confirmPassword} />
              </label>
            )}
            {status.message && <div aria-live="polite" className={`form-status ${status.type}`}>{status.message}</div>}
            <button className="button button-lime auth-submit" disabled={loading} type="submit">
              {loading ? "One moment..." : isRegister ? "Create account" : "Sign in"}
              {!loading && <Icon name="arrow" />}
            </button>
          </form>
          <div className="auth-switch">
            {isRegister ? "Already have an account?" : "New to Together?"}
            <button onClick={() => onNavigate(isRegister ? "login" : "register")}>
              {isRegister ? "Sign in" : "Create an account"}
            </button>
          </div>
          <div className="auth-disclaimer"><Icon name="lock" size={15} /> Your account details are sent securely to the Together server.</div>
          {!isRegister && (
            <button className="master-login-link" onClick={() => onNavigate("master-login")}>
              Master trader? Sign in here
            </button>
          )}
        </section>
      </div>
    </main>
  );
}
