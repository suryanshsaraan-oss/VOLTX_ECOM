import { useState, useEffect, useRef } from "react";
import "../styles/about.css";
import { useCart } from "../context/CartContext";

export default function About({ onNavigate }) {
  const { cart } = useCart();

  const [isLightTheme, setIsLightTheme] = useState(() => {
    const savedTheme = localStorage.getItem("voltx-theme");
    if (savedTheme) return savedTheme === "light";
    return window.matchMedia("(prefers-color-scheme: light)").matches;
  });

  const [menuOpen, setMenuOpen] = useState(false);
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

    const revealElements = container.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const go = (page) => (e) => {
    setMenuOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page);
    }
  };

  return (
    <div ref={pageRef}>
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
                href="./about.html"
                className="active"
                aria-current="page"
                onClick={go("about")}
              >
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
              <a href="./contact.html" onClick={go("contact")}>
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
      </header>

      <main>
        <section className="about-hero" aria-labelledby="about-title">
          <div className="hero-grid"></div>
          <div className="about-hero-content">
            <span className="hero-eyebrow">01 / ABOUT VOLTX</span>
            <h1 id="about-title">
              Powering The <span className="text-glow">Future</span>
            </h1>
            <p>
              VoltX is your destination for next-generation electronics, smart
              gadgets and technology built for the way you live, work and connect.
            </p>
          </div>
        </section>

        <div className="current-line" aria-hidden="true">
          <span className="pulse-dot"></span>
        </div>

        <div className="content-wrapper">
          <section className="section">
            <header className="section-header reveal">
              <span className="section-tag">02 / OUR STORY</span>
              <h2>
                Technology Without <span className="text-glow">Limits</span>
              </h2>
              <p>
                Built around innovation, quality and the excitement of modern
                technology.
              </p>
            </header>

            <div className="story-grid">
              <div className="story-text reveal">
                <h3>Why VoltX?</h3>
                <p>
                  Technology is changing faster than ever. New smartphones,
                  laptops, wearables and smart devices are constantly reshaping
                  how we interact with the world.
                </p>
                <p>
                  <span className="story-highlight">VoltX</span> was created to
                  make discovering that technology simple, exciting and
                  accessible.
                </p>
                <p>
                  From powerful laptops and smartphones to headphones,
                  smartwatches and accessories, we bring together products
                  designed for performance, reliability and everyday use.
                </p>
              </div>

              <div className="story-visual reveal">
                <div className="energy-ring">
                  <span className="energy-bolt">&#9889;</span>
                </div>
              </div>
            </div>
          </section>

          <section className="section">
            <header className="section-header reveal">
              <span className="section-tag">03 / WHAT DRIVES US</span>
              <h2>
                Mission &amp; <span className="text-glow">Vision</span>
              </h2>
            </header>

            <div className="mission-grid">
              <article className="mission-card reveal">
                <span className="mission-icon">&#9889;</span>
                <h3>Our Mission</h3>
                <p>
                  To make modern technology easier to discover by providing
                  reliable, high-performance electronics with a seamless shopping
                  experience.
                </p>
              </article>

              <article className="mission-card reveal">
                <span className="mission-icon">&#9733;</span>
                <h3>Our Vision</h3>
                <p>
                  To become a trusted destination for technology enthusiasts by
                  constantly connecting people with the devices that power their
                  future.
                </p>
              </article>
            </div>
          </section>

          <section className="section">
            <header className="section-header reveal">
              <span className="section-tag">04 / WHY VOLTX</span>
              <h2>
                Why Choose <span className="text-glow">VoltX?</span>
              </h2>
              <p>Everything you need to make smarter technology choices.</p>
            </header>

            <div className="features-grid">
              <article className="feature-card reveal">
                <span className="feature-number">01 / QUALITY</span>
                <h3>Reliable Technology</h3>
                <p>
                  We focus on products that combine performance, useful features
                  and dependable everyday functionality.
                </p>
              </article>

              <article className="feature-card reveal">
                <span className="feature-number">02 / EXPERIENCE</span>
                <h3>Simple Shopping</h3>
                <p>
                  A clean and modern interface makes discovering your next device
                  quick, simple and enjoyable.
                </p>
              </article>

              <article className="feature-card reveal">
                <span className="feature-number">03 / FUTURE</span>
                <h3>Always Evolving</h3>
                <p>
                  Technology never stands still. Neither do we. VoltX is built
                  around the future of connected devices.
                </p>
              </article>
            </div>
          </section>

          <section className="section">
            <header className="section-header reveal">
              <span className="section-tag">05 / TECHNOLOGIES</span>
              <h2>
                Built With <span className="text-glow">Modern Technology</span>
              </h2>
              <p>The technologies powering the VoltX experience.</p>
            </header>

            <div className="technology-grid">
              <article className="technology-card reveal">
                <div className="technology-icon">HTML</div>
                <h3>HTML5</h3>
                <p>
                  Used to create the structure and semantic layout of the VoltX
                  website, including navigation, product sections, forms and
                  page content.
                </p>
              </article>

              <article className="technology-card reveal">
                <div className="technology-icon">CSS</div>
                <h3>CSS3</h3>
                <p>
                  Used to create the modern VoltX interface, including
                  responsive layouts, animations, themes, glowing effects and
                  cards.
                </p>
              </article>

              <article className="technology-card reveal">
                <div className="technology-icon">JS</div>
                <h3>JavaScript</h3>
                <p>
                  Planned for future functionality such as dynamic product
                  interactions, cart management, form validation and other
                  interactive features.
                </p>
                <span className="future-badge">FUTURE DEVELOPMENT</span>
              </article>

              <article className="technology-card reveal">
                <div className="technology-icon">RX</div>
                <h3>React</h3>
                <p>
                  Planned for future development to transform VoltX into a more
                  scalable and component-based web application with reusable UI
                  components.
                </p>
                <span className="future-badge">FUTURE DEVELOPMENT</span>
              </article>

              <article className="technology-card reveal">
                <div className="technology-icon">Aa</div>
                <h3>Google Fonts</h3>
                <p>
                  Rajdhani and Inter are used to give VoltX its futuristic
                  display style while keeping the website clean and readable.
                </p>
              </article>

              <article className="technology-card reveal">
                <div className="technology-icon">UI</div>
                <h3>Responsive UI</h3>
                <p>
                  Responsive design techniques ensure that the VoltX interface
                  works smoothly across desktops, tablets and mobile devices.
                </p>
              </article>
            </div>
          </section>

          <section className="cta-section reveal">
            <h2>Ready To Power Up?</h2>
            <p>
              Explore our collection and find the technology built for your next
              move.
            </p>
            <a href="./index.html" className="cta-button" onClick={go("home")}>
              Explore VoltX <span className="cta-arrow">&rarr;</span>
            </a>
          </section>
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