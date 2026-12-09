import { useState, useEffect } from "react";
import "../styles/logout.css";
import { useCart } from "../context/CartContext";

export default function Logout({ onNavigate, user }) {
  const { clearCart } = useCart();

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [loggedOut, setLoggedOut] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const savedTheme = localStorage.getItem("voltx-theme");
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;

    if (savedTheme === "light" || (!savedTheme && prefersLight)) {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setConfirmOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleConfirmLogout = () => {
    localStorage.removeItem("voltx-user");
    clearCart();
    setConfirmOpen(false);
    setLoggedOut(true);

    setTimeout(() => {
      if (onNavigate) {
        onNavigate("home");
      }
    }, 900);
  };

  const handleCancel = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate("home");
    }
  };

  return (
    <div className="logout-page">
      {loggedOut && (
        <div className="success" role="status">
          Logged out of VoltX &#10003;
        </div>
      )}

      <main className="logout-card">
        <div className="logo">
          <span className="bolt">&#9889;</span>VoltX
        </div>

        <div className="logout-icon">&#10132;</div>

        <h1>{user ? `Logout, ${user.fullname}` : "Logout"}</h1>

        <p className="description">
          {user ? (
            <>
              Signed in as <strong>{user.fullname}</strong> ({user.email}). Are
              you sure you want to logout from your VoltX account?
            </>
          ) : (
            "Are you sure you want to logout from your VoltX account?"
          )}
        </p>

        <div className="buttons">
          <a href="./index.html" className="btn cancel-btn" onClick={handleCancel}>
            Cancel
          </a>

          <button
            type="button"
            className="btn logout-btn"
            onClick={() => setConfirmOpen(true)}
          >
            Logout
          </button>
        </div>

        <p className="security-text">
          {user ? `${user.fullname.toUpperCase()} \u2022 SECURE SESSION` : "VOLTX \u2022 SECURE SESSION"}
        </p>
      </main>

      <div
        className={`confirmation ${confirmOpen ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-logout-title"
      >
        <div className="confirmation-box">
          <h2 id="confirm-logout-title">Confirm Logout</h2>

          <p>
            {user
              ? `End current VoltX session for ${user.fullname}?`
              : "Do you really want to end your current VoltX session?"}
          </p>

          <div className="confirm-buttons">
            <button
              type="button"
              className="yes-btn"
              onClick={handleConfirmLogout}
            >
              Yes, Logout
            </button>

            <button
              type="button"
              className="no-btn"
              onClick={() => setConfirmOpen(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}