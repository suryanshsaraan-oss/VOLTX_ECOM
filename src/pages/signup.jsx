import { useState, useEffect } from "react";
import "../styles/auth.css";
import { useCart } from "../context/CartContext";

export default function SignUp({ onNavigate, user }) {
  const { cart } = useCart();

  const [isLightTheme, setIsLightTheme] = useState(() => {
    const savedTheme = localStorage.getItem("voltx-theme");
    if (savedTheme) return savedTheme === "light";
    return window.matchMedia("(prefers-color-scheme: light)").matches;
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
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

    if (formData.password !== formData.confirmPassword) {
      setIsError(true);
      setStatusMessage("Passwords do not match.");
      return;
    }

    if (!formData.terms) {
      setIsError(true);
      setStatusMessage("Please agree to the Terms of Service.");
      return;
    }

    const newUser = {
      fullname: formData.fullname.trim(),
      email: formData.email.trim(),
      password: formData.password,
    };

    localStorage.setItem("voltx-user", JSON.stringify(newUser));
    localStorage.setItem("voltx-registered-user", JSON.stringify(newUser));

    setIsError(false);
    setStatusMessage(`Account created for ${newUser.fullname} \u2713`);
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
                  <a href="./signin.html" onClick={go("signin")}>
                    Sign In
                  </a>
                </li>
                <li>
                  <a
                    href="./signup.html"
                    className="active"
                    aria-current="page"
                    onClick={go("signup")}
                  >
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
            <span className="auth-eyebrow">JOIN VOLTX</span>
            <h1>Create Account</h1>
            <p>Sign up to unlock member deals and track your orders.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="fullname">Full Name</label>
              <input
                type="text"
                id="fullname"
                name="fullname"
                placeholder="Your full name"
                value={formData.fullname}
                onChange={handleChange}
                required
              />
            </div>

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
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirm-password">Confirm Password</label>
              <input
                type="password"
                id="confirm-password"
                name="confirmPassword"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-options">
              <label className="checkbox-group">
                <input
                  type="checkbox"
                  id="terms"
                  name="terms"
                  checked={formData.terms}
                  onChange={handleChange}
                  required
                />
                I agree to the{" "}
                <a href="./terms.html" onClick={(e) => e.preventDefault()}>
                  Terms of Service
                </a>
              </label>
            </div>

            <button type="submit" className="auth-submit">
              Create Account <span className="cta-arrow">&rarr;</span>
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

          <div className="auth-divider">ALREADY A MEMBER</div>

          <p className="auth-switch">
            Already have an account?{" "}
            <a href="./signin.html" onClick={go("signin")}>
              Sign in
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