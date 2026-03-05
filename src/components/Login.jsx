import { useState } from "react";
import { useDirectory } from "../context/DirectoryContext";

export default function Login() {
  const { login } = useDirectory();
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const success = login(password);
    if (!success) {
      setError(true);
      setPassword("");
    }
  }

  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-icon">&#9962;</div>
        <h1 className="login-title">Church Directory</h1>
        <p className="login-subtitle">Enter the congregation password to continue</p>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(false); }}
            className={`login-input${error ? " login-input--error" : ""}`}
            autoFocus
          />
          {error && <p className="login-error">Incorrect password. Try again.</p>}
          <button type="submit" className="login-btn">Enter Directory</button>
        </form>
        <p className="login-hint">Contact your church admin for the password.</p>
      </div>
    </div>
  );
}
