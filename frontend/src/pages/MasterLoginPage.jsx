import { useState } from "react";
import Icon from "../components/Icon";

export default function MasterLoginPage({ onMasterLogin }) {
  const [values, setValues] = useState({ email: "", password: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const update = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
    setStatus({ type: "", message: "" });
  };

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/master/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: values.email.trim(),
          password: values.password,
        }),
      });
      const result = await response.json();
      if (!response.ok || result.error) {
        throw new Error(result.error || "We couldn't sign you in. Please try again.");
      }

      const sessionResponse = await fetch("/api/master/session", { credentials: "include" });
      const sessionResult = await sessionResponse.json();
      if (!sessionResponse.ok || !sessionResult.master) {
        throw new Error(sessionResult.error || "Master sign-in could not be verified.");
      }

      setValues((current) => ({ ...current, password: "" }));
      onMasterLogin();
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
    <main className="auth-page master-auth-page">
      <div className="auth-backdrop auth-backdrop-one" />
      <div className="auth-backdrop auth-backdrop-two" />
      <div className="auth-layout master-auth-layout">
        <section className="auth-story master-auth-story">
          <div className="eyebrow"><span className="eyebrow-dot" /> MASTER TRADER PORTAL</div>
          <h1>Lead with<br /><span>intention.</span></h1>
          <p>Sign in to the private Together master trader portal and manage your trading presence.</p>
          <div className="auth-story-note"><Icon name="shield" size={18} /><span>Secure, cookie-based master access.</span></div>
          <div className="auth-decoration">m<span>.</span></div>
        </section>

        <section className="auth-form-wrap master-form-wrap">
          <div className="master-lock-icon"><Icon name="lock" size={20} /></div>
          <div className="auth-form-heading">
            <span className="section-kicker">PRIVATE ACCESS</span>
            <h2>Master sign in</h2>
            <p>Use your master trader credentials to continue.</p>
          </div>
          <form className="auth-form" onSubmit={submit}>
            <label className="form-field">
              <span>Email address</span>
              <input
                autoComplete="username"
                name="email"
                onChange={update}
                placeholder="master@example.com"
                required
                type="email"
                value={values.email}
              />
            </label>
            <label className="form-field">
              <span>Password</span>
              <input
                autoComplete="current-password"
                name="password"
                onChange={update}
                placeholder="Enter your password"
                required
                type="password"
                value={values.password}
              />
            </label>
            {status.message && <div aria-live="polite" className={`form-status ${status.type}`}>{status.message}</div>}
            <button className="button button-lime auth-submit" disabled={loading} type="submit">
              {loading ? "Signing in..." : "Sign in to master portal"}
              {!loading && <Icon name="arrow" />}
            </button>
          </form>
          <div className="master-secure-note"><Icon name="shield" size={14} /> Your session is stored in a secure, HTTP-only cookie.</div>
        </section>
      </div>
    </main>
  );
}
