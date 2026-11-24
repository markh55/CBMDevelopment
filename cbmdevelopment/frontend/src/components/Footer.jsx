import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p>© {new Date().getFullYear()} CBM Development</p>
        <Link to="/contact">Contact Us</Link>
      </div>

      <style>{`
        .site-footer {
          width: 100%;
          background: #0a2740;
          color: #f7f8fb;
        }

        .site-footer-inner {
          width: min(1200px, calc(100% - 80px));
          min-height: 96px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        .site-footer p,
        .site-footer a {
          color: rgba(247, 248, 251, 0.86);
          font-size: 0.95rem;
        }

        .site-footer a {
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .site-footer a:hover {
          color: #ffffff;
        }

        @media screen and (max-width: 768px) {
          .site-footer-inner {
            width: min(100% - 40px, 560px);
            min-height: 88px;
          }
        }
      `}</style>
    </footer>
  );
}

export default Footer;
