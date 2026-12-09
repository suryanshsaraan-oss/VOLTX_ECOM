import { useState, useEffect, useRef } from "react";
import "./styles/style.css";
import { products } from "./data/product";
import { CartProvider, useCart } from "./context/CartContext";
import { placeOrderPromise } from "./utils/orderService";
import About from "./pages/about";
import Cart from "./pages/cart";
import Contact from "./pages/contact";
import Logout from "./pages/logout";
import SignIn from "./pages/signin";
import SignUp from "./pages/signup";

function getStoredUser() {
  try {
    const raw = localStorage.getItem("voltx-user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function VoltXStorefront({ onNavigate, user }) {
  const { cart, addToCart, clearCart } = useCart();

  const [isLightTheme, setIsLightTheme] = useState(() => {
    const savedTheme = localStorage.getItem("voltx-theme");
    if (savedTheme) return savedTheme === "light";
    return window.matchMedia("(prefers-color-scheme: light)").matches;
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [checkoutStatus, setCheckoutStatus] = useState("");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const pageRef = useRef(null);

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
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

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

  useEffect(() => {
    const container = pageRef.current;
    if (!container) return;

    const cards = container.querySelectorAll(".product-card");
    cards.forEach((card, i) => {
      card.style.transitionDelay = `${i * 80}ms`;
    });

    const revealEls = container.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add("visible"), i * 60);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

  const go = (page) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(page);
  };

  const handleCheckout = () => {
    setIsPlacingOrder(true);
    setCheckoutStatus("Processing order...");

    placeOrderPromise(cart)
      .then((receipt) => {
        setCheckoutStatus(
          `Order ${receipt.orderId} confirmed! ${receipt.itemCount} item(s) — Rs ${receipt.total.toLocaleString("en-IN")}`
        );
        clearCart();
      })
      .catch((err) => {
        setCheckoutStatus(err.message);
      })
      .finally(() => {
        setIsPlacingOrder(false);
      });
  };

  return (
    <div ref={pageRef}>
      {loading && (
        <div className="voltx-loader" aria-label="Loading VoltX" role="status">
          <div className="loader-logo">
            <span className="loader-bolt">&#9889;</span>VoltX
          </div>
          <div className="loader-track">
            <span className="loader-progress"></span>
          </div>
          <span className="loader-text">POWERING UP...</span>
        </div>
      )}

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
              <a
                href="./index.html"
                className="active"
                aria-current="page"
                onClick={go("home")}
              >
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

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-floating-images left-images">
            <div className="floating-item zoom-anim">
              <img
                src="/photos/WhatsApp Image 2026-08-23 at 5.46.54 PM.jpeg"
                alt="Apex Pro Smartphone"
              />
            </div>
            <div className="floating-item zoom-anim delay-1">
              <img
                src="/photos/All in One _ Laptop Visuals.jpg"
                alt="Zenith Ultra Laptop"
              />
            </div>
          </div>

          <div className="hero-content">
            <span className="hero-eyebrow">
              {user ? `WELCOME BACK, ${user.fullname.toUpperCase()}` : "POWERED UP \u2022 NEW ARRIVALS"}
            </span>
            <h1 id="hero-title">
              Next-Gen Electronics<br />
              at Your <span className="text-glow">Fingertips</span>
            </h1>
            <p>
              Discover the latest smartphones, laptops, smart home gear, and
              accessories with unbeatable deals.
            </p>
            <a href="#products" className="cta-button">
              Shop Now <span className="cta-arrow">&rarr;</span>
            </a>
          </div>

          <div className="hero-floating-images right-images">
            <div className="floating-item zoom-anim delay-2">
              <img
                src="/photos/WhatsApp Image 2026-08-23 at 5.47.41 PM.jpeg"
                alt="Pulse Smartwatch Series 5"
              />
            </div>
            <div className="floating-item zoom-anim delay-3">
              <img
                src="/photos/dea02608-bf89-4cf7-ade3-4e427650598a.jpg"
                alt="SonicX Wireless Headphones"
              />
            </div>
          </div>
        </section>

        <div className="current-line" aria-hidden="true">
          <span className="pulse-dot"></span>
        </div>

        <div className="content-wrapper">
          <section
            id="products"
            className="products-section"
            aria-labelledby="section-title"
          >
            <header className="section-header reveal">
              <span className="section-tag">01 / CATALOG</span>
              <h2 id="section-title">Featured Devices</h2>
              <p>Handpicked technology crafted for performance and reliability.</p>
            </header>

            <div id="cart-summary" style={{ marginBottom: "20px" }}>
              <p>
                Cart Items: <strong>{cart.length}</strong> | Total:{" "}
                <strong>Rs {totalAmount.toLocaleString("en-IN")}</strong>
                {cart.length > 0 && (
                  <>
                    <button
                      type="button"
                      className="buy-btn"
                      style={{ marginLeft: "12px", width: "auto", padding: "8px 16px" }}
                      disabled={isPlacingOrder}
                      onClick={handleCheckout}
                    >
                      {isPlacingOrder ? "Processing..." : "Checkout"}
                    </button>
                    <button
                      type="button"
                      className="buy-btn"
                      style={{ marginLeft: "8px", width: "auto", padding: "8px 16px" }}
                      onClick={clearCart}
                    >
                      Clear Cart
                    </button>
                  </>
                )}
              </p>
              {checkoutStatus && <p>{checkoutStatus}</p>}
            </div>

            <div className="product-grid">
              {products.map((item) => (
                <article key={item.id} className="product-card reveal">
                  <figure className="product-image-container">
                    {item.badge && (
                      <span className={`product-badge ${item.badgeClass}`}>
                        {item.badge}
                      </span>
                    )}
                    <img src={item.image} alt={item.alt} />
                    <figcaption className="sr-only">{item.srLabel}</figcaption>
                  </figure>
                  <div className="product-info">
                    <h3>{item.name}</h3>
                    <p className="price">
                      Rs {item.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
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

          <div className="current-line" aria-hidden="true">
            <span className="pulse-dot"></span>
          </div>

          <aside className="promo-sidebar reveal" aria-label="Promotional Sidebar">
            <section className="promo-card">
              <span className="section-tag">MEMBER PERK</span>
              <h3>
                {user
                  ? `Hi ${user.fullname}! Use code VOLTX15 in Cart for 15% off your order!`
                  : <>Sign up today and get an extra <span className="text-glow">15% off</span> your first hardware order!</>}
              </h3>
              <a
                href={user ? "./cart.html" : "./signup.html"}
                className="promo-btn"
                onClick={go(user ? "cart" : "signup")}
              >
                {user ? "Go to Cart" : "Join Now"} <span className="cta-arrow">&rarr;</span>
              </a>
            </section>
          </aside>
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

function VoltXRouter() {
  const [currentPage, setCurrentPage] = useState("home");
  const [user, setUser] = useState(() => getStoredUser());

  const navigateTo = (page) => {
    setUser(getStoredUser());
    setCurrentPage(page);
  };

  switch (currentPage) {
    case "about":
      return <About onNavigate={navigateTo} user={user} />;
    case "cart":
      return <Cart onNavigate={navigateTo} user={user} />;
    case "contact":
      return <Contact onNavigate={navigateTo} user={user} />;
    case "logout":
      return <Logout onNavigate={navigateTo} user={user} />;
    case "signin":
      return <SignIn onNavigate={navigateTo} user={user} />;
    case "signup":
      return <SignUp onNavigate={navigateTo} user={user} />;
    default:
      return <VoltXStorefront onNavigate={navigateTo} user={user} />;
  }
}

export default function App() {
  return (
    <CartProvider>
      <VoltXRouter />
    </CartProvider>
  );
}