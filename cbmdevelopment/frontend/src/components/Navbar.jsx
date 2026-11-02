import { useState } from "react";
import logo from "../assets/cbm-logo.svg";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Web Design", href: "/web-design" },
    { label: "SEO", href: "/seo" },
    { label: "Our Work", href: "/our-work" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <nav
        className={`navbar ${menuOpen ? "menu-open" : ""}`}
        aria-label="Main navigation"
      >
        <div className="navbar-row">
          <a href="/" className="logo-link" aria-label="CBM Development home">
            <img
              src={logo}
              alt="CBM Development"
              className={`logo ${menuOpen ? "logo-white" : ""}`}
            />
          </a>

          <button
            type="button"
            className={`nav-toggle ${menuOpen ? "is-open" : ""}`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="nav-line nav-line-1" />
            <span className="nav-line nav-line-2" />
            <span className="nav-line nav-line-3" />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="menu-overlay" role="menu" aria-label="Mobile menu">
          <div className="menu-content">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="menu-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}

      <style>{`
        .navbar {
          position: relative;
          width: 100%;
          background: #f2f2f2;
          border-bottom: 1px solid rgba(0, 29, 102, 0.15);
          z-index: 25;
          transition: background 0.2s ease;
        }

        .navbar.menu-open {
          background: rgba(0, 31, 56, 0.9);
        }

        .navbar-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 76px;
          padding: 0 22px 0 16px;
          box-sizing: border-box;
        }

        .logo-link {
          display: inline-flex;
          align-items: center;
          text-decoration: none;
        }

        .logo {
          display: block;
          width: 165px;
          height: auto;
          transition: filter 0.2s ease;
        }

        .logo-white {
          filter: brightness(0) invert(1);
        }

        .nav-toggle {
          position: relative;
          width: 60px;
          height: 40px;
          border: none;
          background: transparent;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
        }

        .nav-line {
          position: absolute;
          display: block;
          width: 38px;
          height: 4px;
          background: #001d66;
          border-radius: 2px;
          transition: all 0.25s ease;
        }

        .navbar.menu-open .nav-line {
          background: #ffffff;
        }

        .nav-line-1 { transform: translateY(-10px); }
        .nav-line-2 { transform: translateY(0); }
        .nav-line-3 { transform: translateY(10px); }

        .nav-toggle.is-open .nav-line-1 {
          transform: rotate(45deg);
        }

        .nav-toggle.is-open .nav-line-2 {
          opacity: 0;
        }

        .nav-toggle.is-open .nav-line-3 {
          transform: rotate(-45deg);
        }

        .menu-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 31, 56, 0.97);
          z-index: 20;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding: 112px 0 0 56px;
          box-sizing: border-box;
        }

        .menu-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 18px;
        }

        .menu-link {
          color: #f3f4f7;
          text-decoration: none;
          font-size: clamp(2.4rem, 4vw, 4.7rem);
          line-height: 0.95;
          letter-spacing: -0.06em;
          font-weight: 300;
          transition: transform 0.22s ease, opacity 0.22s ease, text-shadow 0.22s ease;
          display: inline-block;
          transform-origin: left center;
        }

        .menu-link:hover {
          opacity: 1;
          transform: scale(1.12) translateX(6px);
          text-shadow: 0 0 18px rgba(255, 255, 255, 0.18);
        }

        @media (max-width: 768px) {
          .navbar {
            position: sticky;
            top: 0;
            z-index: 40;
          }

          .navbar-row {
            padding: 0 18px 0 12px;
            min-height: 70px;
          }

          .logo {
            width: 130px;
          }

          .nav-toggle {
            width: 48px;
          }

          .nav-line {
            width: 30px;
          }

          .menu-overlay {
            position: fixed;
            inset: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 44px 36px 60px;
          }

          .menu-content {
            align-items: center;
            justify-content: center;
            gap: 26px;
            width: 100%;
            max-width: 440px;
            text-align: center;
          }

          .menu-link {
            font-size: clamp(2.8rem, 8vw, 5.2rem);
            transform-origin: center center;
            line-height: 0.9;
          }

          .menu-link:hover {
            transform: scale(1.08);
          }
        }
      `}</style>
    </>
  );
}

export default Navbar;
