import { useState } from "react";
import Icon from "../components/Icon";

export default function LinkAccountPage({ token, accountExists, onAccountLinked, onNavigate }) {
  const [values, setValues] = useState({ account_number: "", broker_name: "", password: "" });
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
      const response = await fetch("/api/trader/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          account_number: values.account_number.trim(),
          broker_name: values.broker_name.trim(),
          password: values.password,
        }),
      });
      const result = await response.json();
      if (!response.ok || result.error) {
        throw new Error(result.error || "We couldn't save the account details. Please try again.");
      }
      if (!result._id) {
        throw new Error("The server response did not include the saved account.");
      }
      onAccountLinked(result._id);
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
    <section className="link-account-page">
      <div className="link-account-heading">
        <div className="link-account-icon"><Icon name="wallet" size={23} /></div>
        <span className="section-kicker">ACCOUNT SETUP</span>
        <h2>{accountExists ? "An account is already on file" : "Add your existing broker account"}</h2>
        <p>
          {accountExists
            ? "This profile already has an account record. You can return to your dashboard."
            : "Enter the details for an account you already hold with a broker. Together will save the details to your profile."}
        </p>
      </div>

      {accountExists ? (
        <button className="button button-lime link-account-back" onClick={() => onNavigate("dashboard")}>
          Back to dashboard <Icon name="arrow" size={17} />
        </button>
      ) : (
        <>
          <form className="link-account-form" onSubmit={submit}>
            <label className="form-field">
              <span>Broker name</span>
              <input
                autoComplete="organization"
                maxLength={80}
                name="broker_name"
                onChange={update}
                placeholder="e.g. Your brokerage"
                required
                value={values.broker_name}
              />
            </label>
            <label className="form-field">
              <span>Broker account number</span>
              <input
                autoComplete="off"
                maxLength={64}
                name="account_number"
                onChange={update}
                placeholder="Enter your account number"
                required
                value={values.account_number}
              />
            </label>
            <label className="form-field">
              <span>Broker account password</span>
              <input
                autoComplete="off"
                name="password"
                onChange={update}
                placeholder="Enter your broker account password"
                required
                type="password"
                value={values.password}
              />
            </label>
            <div className="account-storage-note">
              <Icon name="shield" size={17} />
              <p>
                Account number and broker name are saved to Together. The password is stored as a one-way hash.
                These details are <strong>not sent to or verified with your broker</strong>, and this does not enable live trading.
              </p>
            </div>
            {status.message && <div aria-live="polite" className={`form-status ${status.type}`}>{status.message}</div>}
            <button className="button button-lime link-account-submit" disabled={loading} type="submit">
              {loading ? "Saving account details..." : "Save account details"}
              {!loading && <Icon name="arrow" size={17} />}
            </button>
          </form>
          <button className="link-account-cancel" onClick={() => onNavigate("dashboard")}>Cancel and return to dashboard</button>
        </>
      )}
    </section>
  );
}
