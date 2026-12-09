import { useState, useEffect } from "react";
import "../styles/cart.css";
import { useCart } from "../context/CartContext";
import Payment from "./payment";

export default function Cart({ onNavigate, user }) {
  const { cart, addToCart, removeFromCart } = useCart();

  const [isLightTheme, setIsLightTheme] = useState(() => {
    const savedTheme = localStorage.getItem("voltx-theme");
    if (savedTheme) return savedTheme === "light";
    return window.matchMedia("(prefers-color-scheme: light)").matches;
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [promoMessage, setPromoMessage] = useState("");
  const [checkoutStatus, setCheckoutStatus] = useState("");
  const [paymentOpen, setPaymentOpen] = useState(false);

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
    document.body.style.overflow = menuOpen || paymentOpen ? "hidden" : "";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setPaymentOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, paymentOpen]);

  // Group identical items from the cart array so + / - / remove work cleanly
  const groupedItems = cart.reduce((acc, item, index) => {
    const existing = acc.find((entry) => entry.item.id === item.id);
    if (existing) {
      existing.qty += 1;
      existing.indices.push(index);
    } else {
      acc.push({ item, qty: 1, indices: [index] });
    }
    return acc;
  }, []);

  const subtotal = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);
  const discountAmount = subtotal * discountRate;
  const discountedSubtotal = subtotal - discountAmount;
  const estimatedTax = subtotal > 0 ? 140 : 0;
  const total = Math.max(0, discountedSubtotal + estimatedTax);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoMessage("Enter a promo code first.");
      return;
    }
    if (code === "VOLTX15") {
      setDiscountRate(0.15);
      setPromoMessage("15% member discount applied!");
    } else {
      setDiscountRate(0);
      setPromoMessage("Invalid promo code. Try VOLTX15.");
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      setCheckoutStatus("Your cart is empty.");
      return;
    }

    let activeUser = user;
    if (!activeUser) {
      try {
        activeUser = JSON.parse(localStorage.getItem("voltx-user") || "null");
      } catch {
        activeUser = null;
      }
    }

    if (!activeUser) {
      setCheckoutStatus("Please sign up first to proceed to payment.");
      setTimeout(() => {
        if (onNavigate) onNavigate("signup");
      }, 500);
      return;
    }

    setCheckoutStatus("");
    setPaymentOpen(true);
  };

  const go = (page) => (e) => {
    setMenuOpen(false);
    setPaymentOpen(false);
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
              <a
                href="./cart.html"
                className="active"
                aria-current="page"
                onClick={go("cart")}
              >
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

      <main className="cart-main">
        <div className="cart-container">
          <header className="cart-header">
            <span className="cart-eyebrow">
              {user ? `${user.fullname.toUpperCase()}'S BAG` : "YOUR BAG"}
            </span>
            <h1>{user ? `${user.fullname}'s Shopping Cart` : "Shopping Cart"}</h1>
          </header>

          <div className="cart-layout">
            <section className="cart-items" aria-label="Cart Items">
              {groupedItems.length === 0 ? (
                <article className="cart-item">
                  <div className="item-details">
                    <h3>Your cart is empty</h3>
                    <p className="item-meta">
                      Add devices from Home to see them here.
                    </p>
                  </div>
                </article>
              ) : (
                groupedItems.map(({ item, qty, indices }) => (
                  <article key={item.id} className="cart-item">
                    <div className="item-image">
                      <img src={item.image} alt={item.alt || item.name} />
                    </div>
                    <div className="item-details">
                      <h3>{item.name}</h3>
                      <p className="item-meta">
                        {item.badge ? `${item.badge} | ` : ""}VoltX Verified
                      </p>
                      <span className="item-price">
                        Rs{" "}
                        {(item.price * qty).toLocaleString("en-IN", {
                          minimumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                    <div className="item-actions">
                      <div className="quantity-control">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() =>
                            removeFromCart(indices[indices.length - 1])
                          }
                        >
                          -
                        </button>
                        <span>{qty}</span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() => addToCart(item)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="remove-btn"
                        aria-label={`Remove ${item.name} from cart`}
                        onClick={() => {
                          [...indices]
                            .sort((a, b) => b - a)
                            .forEach((idx) => removeFromCart(idx));
                        }}
                      >
                        &times;
                      </button>
                    </div>
                  </article>
                ))
              )}
            </section>

            <aside className="cart-summary" aria-label="Order Summary">
              <h2>Order Summary</h2>

              {user && (
                <div className="summary-row">
                  <span>Account</span>
                  <span className="text-teal">{user.fullname}</span>
                </div>
              )}

              <div className="summary-row">
                <span>Subtotal</span>
                <span>
                  Rs{" "}
                  {subtotal.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>

              {discountAmount > 0 && (
                <div className="summary-row">
                  <span>Member Discount (15%)</span>
                  <span className="text-teal">
                    -Rs{" "}
                    {discountAmount.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
              )}

              <div className="summary-row">
                <span>Estimated Shipping</span>
                <span className="text-teal">FREE</span>
              </div>

              <div className="summary-row">
                <span>Estimated Tax</span>
                <span>
                  Rs{" "}
                  {estimatedTax.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>

              <div className="promo-box">
                <input
                  type="text"
                  placeholder="Promo code (try VOLTX15)"
                  aria-label="Promo code"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                />
                <button type="button" onClick={handleApplyPromo}>
                  Apply
                </button>
              </div>
              {promoMessage && <p className="item-meta">{promoMessage}</p>}

              <div className="summary-row total-row">
                <span>Total</span>
                <span>
                  Rs{" "}
                  {total.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>

              <button
                type="button"
                className="checkout-btn"
                onClick={handleCheckout}
              >
                Proceed to Checkout <span className="cta-arrow">&rarr;</span>
              </button>

              {checkoutStatus && (
                <p className="item-meta" style={{ marginTop: "10px" }}>
                  {checkoutStatus}
                </p>
              )}

              <a
                href="./index.html#products"
                className="continue-shopping"
                onClick={go("home")}
              >
                &larr; Continue Shopping
              </a>
            </aside>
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

      <Payment
        isOpen={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        totalAmount={total}
        user={user}
        onNavigate={onNavigate}
      />
    </div>
  );
}