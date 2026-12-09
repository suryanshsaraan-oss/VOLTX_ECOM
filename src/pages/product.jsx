import { useState, useEffect } from "react";
import "../styles/style.css";
import { products, excitingTools } from "../data/product";
import { useCart } from "../context/CartContext";

const CATEGORIES = [
  { key: "all", label: "All (50)" },
  { key: "mobile", label: "Mobile" },
  { key: "laptop", label: "Laptop" },
  { key: "earphones", label: "Earphones" },
  { key: "electronics", label: "Other Electronics" },
];

export default function ProductsPage({ onNavigate, user }) {
  const { cart, addToCart } = useCart();

  const [isLightTheme, setIsLightTheme] = useState(() => {
    const savedTheme = localStorage.getItem("voltx-theme");
    if (savedTheme) return savedTheme === "light";
    return window.matchMedia("(prefers-color-scheme: light)").matches;
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [showExcitingTools, setShowExcitingTools] = useState(false);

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

  const displayedItems = showExcitingTools
    ? excitingTools
    : activeCategory === "all"
      ? products
      : products.filter((item) => item.category === activeCategory);

  const go = (page) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    if (onNavigate) onNavigate(page);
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

          <div
            className="nav-right"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <button
              type="button"
              onClick={() => {
                setShowExcitingTools((prev) => !prev);
                setActiveCategory("all");
              }}
              style={{
                padding: "7px 14px",
                borderRadius: "999px",
                border: "1px solid var(--orange, #ff6b1a)",
                background: showExcitingTools
                  ? "linear-gradient(135deg, #ff6b1a, #ffb84d)"
                  : "rgba(255, 107, 26, 0.14)",
                color: showExcitingTools ? "#000" : "var(--text, #fff)",
                fontWeight: 700,
                fontSize: "0.82rem",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              &#9889; Exciting Tools
            </button>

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
              <a
                href="./products.html"
                className="active"
                aria-current="page"
                onClick={go("products")}
              >
                Products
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

      <main className="content-wrapper" style={{ paddingTop: "2rem" }}>
        <section className="products-section">
          <header className="section-header visible">
            <span className="section-tag">
              {showExcitingTools
                ? "SPECIAL DROP / EXCITING TOOLS"
                : "01 / FULL CATALOG"}
            </span>
            <h2>
              {showExcitingTools
                ? "Exciting Tools & Collectibles"
                : "Browse All Electronics"}
            </h2>
            <p>
              {showExcitingTools
                ? "Motorized Iron Man helmet, animatronic Deadpool head, Arc Reactor gear & more."
                : "Filter across Mobile, Laptop, Earphones, and essential electronics."}
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginTop: "1.2rem",
              }}
            >
              {CATEGORIES.map((cat) => {
                const isActive = !showExcitingTools && activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => {
                      setShowExcitingTools(false);
                      setActiveCategory(cat.key);
                    }}
                    style={{
                      padding: "8px 16px",
                      borderRadius: "999px",
                      border: isActive
                        ? "1px solid var(--orange, #ff6b1a)"
                        : "1px solid var(--border, #2c2620)",
                      background: isActive
                        ? "var(--orange, #ff6b1a)"
                        : "var(--surface, #16130f)",
                      color: isActive ? "#000" : "var(--text, #fff)",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {cat.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setShowExcitingTools(true)}
                style={{
                  padding: "8px 16px",
                  borderRadius: "999px",
                  border: showExcitingTools
                    ? "1px solid var(--orange, #ff6b1a)"
                    : "1px solid var(--border, #2c2620)",
                  background: showExcitingTools
                    ? "var(--orange, #ff6b1a)"
                    : "var(--surface, #16130f)",
                  color: showExcitingTools ? "#000" : "var(--text, #fff)",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                &#9889; Exciting Tools ({excitingTools.length})
              </button>
            </div>
          </header>

          <div className="product-grid">
            {displayedItems.map((item) => (
              <article key={item.id} className="product-card visible">
                <figure className="product-image-container">
                  {item.badge && (
                    <span className={`product-badge ${item.badgeClass}`}>
                      {item.badge}
                    </span>
                  )}
                  <img src={item.image} alt={item.alt} />
                </figure>
                <div className="product-info">
                  <h3>{item.name}</h3>
                  <p className="price">
                    Rs{" "}
                    {item.price.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                    })}
                  </p>
                  <button
                    type="button"
                    className="buy-btn"
                    onClick={() => addToCart(item)}
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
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