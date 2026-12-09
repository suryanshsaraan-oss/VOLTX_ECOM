import { useState, useEffect } from "react";
import "../styles/contact.css";
import { useCart } from "../context/CartContext";

export default function Contact({ onNavigate }) {
  const { cart } = useCart();

  const [isLightTheme, setIsLightTheme] = useState(() => {
    const savedTheme = localStorage.getItem("voltx-theme");
    if (savedTheme) return savedTheme === "light";
    return window.matchMedia("(prefers-color-scheme: light)").matches;
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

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
    const { name, value } = e.target;
    setSubmitted(false);
    setErrorMsg("");
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.message.trim().length < 10) {
      setErrorMsg("Please enter at least 10 characters in your message.");
      return;
    }

    setSubmitted(true);
    setErrorMsg("");
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 400);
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
            <li>
              <a href="./signup.html" onClick={go("signup")}>
                Sign Up
              </a>
            </li>
            <li>
              <a
                href="./contact.html"
                className="active"
                aria-current="page"
                onClick={go("contact")}
              >
                Contact Us
              </a>
            </li>
            <li>
              <a href="./logout.html" onClick={go("logout")}>
                Logout
              </a>
            </li>
          </ul>
        </nav>
        <div
          className={`nav-backdrop ${menuOpen ? "open" : ""}`}
          id="navBackdrop"
          onClick={() => setMenuOpen(false)}
        ></div>
      </header>

      <main className="contact-main">
        <div className="contact-container">
          <header className="contact-header">
            <span className="contact-eyebrow">GET IN TOUCH</span>
            <h1>We&apos;d Love to Hear From You</h1>
            <p>
              Questions about an order, a product, or just want to say hi? Reach
              out below and the VoltX team will get back to you shortly.
            </p>
          </header>

          <div className="contact-grid">
            <section className="contact-info" aria-label="Contact Information">
              <div>
                <h2>Contact Details</h2>
                <p>Prefer to reach us directly? Here&apos;s how.</p>
              </div>

              <ul className="contact-details">
                <li>
                  <span className="contact-icon" aria-hidden="true">
                    &#9993;
                  </span>
                  <div>
                    <span className="contact-detail-label">Email</span>
                    <a
                      className="contact-detail-value"
                      href="mailto:support@voltx.com"
                    >
                      support@voltx.com
                    </a>
                  </div>
                </li>
                <li>
                  <span className="contact-icon" aria-hidden="true">
                    &#9742;
                  </span>
                  <div>
                    <span className="contact-detail-label">Phone</span>
                    <a
                      className="contact-detail-value"
                      href="tel:+18005550142"
                    >
                      +1 (800) 555-0142
                    </a>
                  </div>
                </li>
                <li>
                  <span className="contact-icon" aria-hidden="true">
                    &#128205;
                  </span>
                  <div>
                    <span className="contact-detail-label">Location</span>
                    <span className="contact-detail-value">
                      221 Circuit Avenue, San Francisco, CA 94103
                    </span>
                  </div>
                </li>
                <li>
                  <span className="contact-icon" aria-hidden="true">
                    &#128337;
                  </span>
                  <div>
                    <span className="contact-detail-label">Support Hours</span>
                    <span className="contact-detail-value">
                      Mon&ndash;Fri, 9AM&ndash;6PM PST
                    </span>
                  </div>
                </li>
              </ul>

              <div className="contact-socials" aria-label="Social Media">
                <a href="#top" aria-label="VoltX on Twitter">
                  &#120143;
                </a>
                <a href="#top" aria-label="VoltX on Instagram">
                  &#9737;
                </a>
                <a href="#top" aria-label="VoltX on LinkedIn">
                  in
                </a>
              </div>
            </section>

            <section className="contact-form-card" aria-label="Contact Form">
              <h2>Send a Message</h2>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell us how we can help..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                  <span className="form-hint">Minimum 10 characters.</span>
                  {errorMsg && <span className="form-hint">{errorMsg}</span>}
                </div>

                <div className="form-submit-row">
                  <button
                    type="submit"
                    className="contact-submit"
                    disabled={submitted}
                  >
                    {submitted ? (
                      "Message Sent \u2713"
                    ) : (
                      <>
                        Send Message <span className="cta-arrow">&rarr;</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </section>
          </div>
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