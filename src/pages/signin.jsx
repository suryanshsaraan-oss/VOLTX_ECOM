import { useState, useEffect } from "react";
import "../styles/auth.css";
import { useCart } from "../context/CartContext";

export default function SignIn({ onNavigate, user }) {
  const { cart } = useCart();

  const [isLightTheme, setIsLightTheme] = useState(() => {
    const savedTheme = localStorage.getItem("voltx-theme");
    if (savedTheme) return savedTheme === "light";
    return window.matchMedia("(prefers-color-scheme: light)").matches;
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [statusMessage, setStatusMessage] = useState("");
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isLightTheme) {
      root.setAttribute("data-theme", "light");
      localStorage.setItem("voltx-theme", "light");
    } else {
      root.removeAttribute("data-theme");
      localStorage.setItem("voltx-theme", "dark");
    }
  }, [isLightTheme]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setStatusMessage("");
    setIsError(false);
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const regRaw = localStorage.getItem("voltx-registered-user");
    const regUser = regRaw ? JSON.parse(regRaw) : null;

    if (!regUser) {
      setIsError(true);
      setStatusMessage("No account found. Please create an account first.");
      return;
    }

    if (regUser.email !== formData.email.trim()) {
      setIsError(true);
      setStatusMessage("No account found with that email. Try signing up first.");
      return;
    }

    if (regUser.password !== formData.password) {
      setIsError(true);
      setStatusMessage("Incorrect password.");
      return;
    }

    const displayName = regUser.fullname;
    localStorage.setItem(
      "voltx-user",
      JSON.stringify({
        fullname: displayName,
        email: regUser.email,
        remember: formData.remember,
      })
    );

    setIsError(false);
    setStatusMessage(`Welcome back, ${displayName} \u2713`);
    setTimeout(() => {
      if (onNavigate) onNavigate("home");
    }, 600);
  };

  const go = (page) => (e) => {
    setMenuOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page);
    }
  };

  return (
    <div>
      <header className="site-header">
        <nav className="navbar" aria-label="Main Navigation">
          <div className="nav-brand">
            <a href="./index.html" onClick={go("home")}>
              <span className="bolt">&#9889;</span>VoltX
            </a>
          </div>

          <div className="nav-right">
            <button
              type="button"
              className="theme-toggle"
              id="themeToggle"
              aria-label="Toggle light and dark mode"
              onClick={() => setIsLightTheme((prev) => !prev)}
            >
              <span className="theme-icon sun-icon">&#9728;</span>
              <span className="theme-icon moon-icon">&#9789;</span>
            </button>

            <button
              type="button"
              className={`nav-toggle ${menuOpen ? "active" : ""}`}
              id="navToggle"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="navLinks"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </button>
          </div>

          <ul className={`nav-links ${menuOpen ? "open" : ""}`} id="navLinks">
            <li>
              <a href="./index.html" onClick={go("home")}>
                Home
              </a>
            </li>
            <li>
              <a href="./about.html" onClick={go("about")}>
                About Us
              </a>
            </li>
            <li>
              <a href="./cart.html" onClick={go("cart")}>
                Cart ({cart.length})
              </a>
            </li>
            {!user && (
              <>
                <li>
                  <a
                    href="./signin.html"
                    className="active"
                    aria-current="page"
                    onClick={go("signin")}
                  >
                    Sign In
                  </a>
                </li>
                <li>
                  <a href="./signup.html" onClick={go("signup")}>
                    Sign Up
                  </a>
                </li>
              </>
            )}
            <li>
              <a href="./contact.html" onClick={go("contact")}>
                Contact Us
              </a>
            </li>
            {user && (
              <li>
                <a href="./logout.html" onClick={go("logout")}>
                  Logout ({user.fullname})
                </a>
              </li>
            )}
          </ul>
        </nav>
        <div
          className={`nav-backdrop ${menuOpen ? "open" : ""}`}
          id="navBackdrop"
          onClick={() => setMenuOpen(false)}
        ></div>
      </header>

      <main className="auth-main">
        <div className="auth-card">
          <div className="auth-card-header">
            <span className="auth-eyebrow">WELCOME BACK</span>
            <h1>Sign In</h1>
            <p>Enter your details to access your VoltX account.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-options">
              <label className="checkbox-group">
                <input
                  type="checkbox"
                  id="remember"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                />
                Remember me
              </label>
              <a
                href="#forgot"
                onClick={(e) => {
                  e.preventDefault();
                  setIsError(false);
                  setStatusMessage("Password reset link sent to your email.");
                }}
              >
                Forgot password?
              </a>
            </div>

            <button type="submit" className="auth-submit">
              Sign In <span className="cta-arrow">&rarr;</span>
            </button>

            {statusMessage && (
              <p
                style={{
                  marginTop: "12px",
                  color: isError ? "var(--pink)" : "var(--teal)",
                  fontSize: "0.9rem",
                }}
              >
                {statusMessage}
              </p>
            )}
          </form>

          <div className="auth-divider">NEW TO VOLTX</div>

          <p className="auth-switch">
            Don&apos;t have an account?{" "}
            <a href="./signup.html" onClick={go("signup")}>
              Create one
            </a>
          </p>
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="bolt">&#9889;</span>VoltX
          </div>
          <p>&copy; 2026 VoltX. All rights reserved.</p>
          <nav aria-label="Footer Navigation">
            <ul className="footer-links">
              <li>
                <a href="./about.html" onClick={go("about")}>
                  About Us
                </a>
              </li>
              <li>
                <a href="./contact.html" onClick={go("contact")}>
                  Contact Us
                </a>
              </li>
              <li>
                <a href="./privacy.html" onClick={(e) => e.preventDefault()}>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="./terms.html" onClick={(e) => e.preventDefault()}>
                  Terms of Service
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  );
}