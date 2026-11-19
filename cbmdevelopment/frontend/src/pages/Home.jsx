import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import hero from "../assets/hero.png";

function Home() {
  const navigate = useNavigate();
  const [, setWork] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/work/")
      .then((response) => response.json())
      .then((data) => setWork(data));
  }, []);

  return (
    <>
      <Navbar />

      <div id="top" className="home-hero">
        <img
          src={hero}
          alt="CBM Development Hero"
          className="home-hero-image"
        />

        <div className="home-copy">
          <h1>CBM Development</h1>
          <p>Digital solutions that move your business forward.</p>
        </div>
      </div>

      <section id="solutions" className="home-content">
        <div className="home-section-inner">
          <div className="home-intro">
            <p className="eyebrow">Your challenge, our solution</p>

            <h3>Turning challenges into possibilities.</h3>

            <p className="supporting-text">
              Every business has its own obstacles and ambitions. We work with
              you to understand what's needed and find practical ways to move
              things forward.
            </p>
          </div>

          <div className="home-feature-stack">
            <div className="feature-block">
              <h4>When something isn't working.</h4>
              <p>
                We look beyond the immediate problem to understand what's
                holding you back, finding smarter ways to overcome obstacles and
                make things work better.
              </p>
            </div>

            <div className="feature-block">
              <h4>When there's an idea to explore.</h4>
              <p>
                Every great idea starts somewhere. We help you explore
                possibilities, work through the details and turn your vision
                into something meaningful.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="our-work" className="home-content-white">
        <div className="home-section-inner">
          <div className="home-intro">
            <p className="eyebrow">Our work</p>

            <h3>We build digital solutions that work.</h3>
            <p className="supporting-text">
              From websites to web applications, we create digital solutions
              that help businesses work better, reach more people and achieve
              their goals.
            </p>
          </div>

          <div className="home-feature-stack">
            <div className="feature-block">
              <h4>Websites</h4>
              <p>
                We design and build websites that are fast, secure and easy to
                use. Our websites are built to help you reach more people and
                grow your business.
              </p>
            </div>
            <div className="feature-block">
              <h4>Web Applications</h4>
              <p>
                We build web applications that help businesses work better. Our
                applications are designed to be fast, secure and easy to use,
                helping you achieve your goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="previous-work" className="home-content-white">
        <div className="home-section-inner centered-block">
          <div className="home-intro center-intro">
            <p className="eyebrow">Previous work</p>
            <h3>Selected projects and work in progress.</h3>
            <p className="supporting-text">
              A placeholder section for recent client work, case studies and
              digital projects. This area will be filled with live examples as
              they are added.
            </p>
          </div>

          <div className="placeholder-grid">
            <div
              className="placeholder-card"
              aria-label="Placeholder project preview"
            />
            <div
              className="placeholder-card"
              aria-label="Placeholder project preview"
            />
            <div
              className="placeholder-card"
              aria-label="Placeholder project preview"
            />
            <div
              className="placeholder-card"
              aria-label="Placeholder project preview"
            />
          </div>
        </div>
      </section>

      <section id="contact" className="home-content-white last-callout">
        <div className="home-section-inner centered-block">
          <div className="home-intro center-intro">
            <p className="eyebrow">Let's work together</p>
            <h3>We'd love to hear from you.</h3>
            <p className="supporting-text">
              If you're looking for a digital solution that works, we'd love to
              hear from you. Get in touch and let's see how we can help.
            </p>
          </div>
          <div>
            {" "}
            <button
              className="glow-btn"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty(
                  "--x",
                  `${e.clientX - r.left}px`,
                );
                e.currentTarget.style.setProperty(
                  "--y",
                  `${e.clientY - r.top}px`,
                );
              }}
              onClick={() => navigate("/contact")}
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      <style>{`
        .home-page {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
          width: 100%;
        }

        .home-logo {
          display: block;
          margin: 0;
        }

        .home-hero {
          position: relative;
          width: 100vw;
          margin-left: calc(50% - 50vw);
          min-height: 420px;
          overflow: hidden;
        }

        .home-hero-image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .home-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background: linear-gradient(
            to right,
            rgba(0, 0, 0, 0.75) 0%,
            rgba(0, 0, 0, 0.45) 40%,
            transparent 75%
          );
        }

        .home-copy {
          position: absolute;
          left: 32px;
          bottom: 32px;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
          max-width: 600px;
          color: white;
        }

        .home-copy h1,
        .home-copy p {
          color: white;
          margin: 0;
        }

        .home-copy h1 {
          font-size: clamp(2rem, 5vw, 4rem);
          line-height: 1.05;
        }

        .home-copy p {
          font-size: clamp(0.9rem, 2vw, 1.2rem);
          max-width: 32rem;
        }

        .home-content {
          background: #0a2740;
          color: #f2f4f8;
          width: 100%;
          padding: 110px 0 120px;
        }
        
        .home-content-white {
          background: #f3f1f1;
          color: #000;
          width: 100%;
          padding: 110px 0 120px;
        }

        .last-callout {
          padding-top: 80px;
        }

        .home-content-white .eyebrow,
        .home-content-white .home-intro h3,
        .home-content-white .supporting-text,
        .home-content-white .feature-block h4,
        .home-content-white .feature-block p {
          color: #111111;
        }

        .home-content-white .feature-block {
          border-left-color: rgba(17, 17, 17, 0.18);
        }

        .home-section-inner {
          width: min(1200px, calc(100% - 80px));
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 90px;
          align-items: center;
        }

        .centered-block {
          grid-template-columns: 1fr;
          justify-items: center;
          text-align: center;
          gap: 42px;
        }

        .center-intro {
          max-width: 760px;
        }

        .placeholder-grid {
          width: min(1100px, 100%);
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 24px;
        }

        .placeholder-card {
          background: linear-gradient(135deg, rgba(10, 39, 64, 0.08), rgba(10, 39, 64, 0.18));
          border: 1px solid rgba(10, 39, 64, 0.12);
          border-radius: 18px;
          min-height: 220px;
          width: 100%;
        }

        .home-intro {
          max-width: 580px;
        }

        .eyebrow {
          margin: 0 0 16px;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          font-size: 1.rem;
          color: rgba(255, 255, 255, 0.7);
        }

        .home-intro h3 {
          margin: 0 0 24px;
          color: #f7f8fb;
          font-size: clamp(1.8rem, 2.6vw, 2.4rem);
          line-height: 1.2;
          letter-spacing: -0.02em;
          font-weight: 500;
        }

        .supporting-text {
          margin: 0;
          color: rgba(247, 248, 251, 0.8);
          font-size: clamp(1rem, 1.2vw, 1.1rem);
          line-height: 1.75;
          max-width: 520px;
        }

        .home-feature-stack {
          display: grid;
          gap: 40px;
          align-content: center;
        }

        .feature-block {
          padding: 0 0 0 28px;
          border-left: 2px solid rgba(255, 255, 255, 0.18);
        }

        .feature-block h4 {
          margin: 0 0 12px;
          color: #f7f8fb;
          font-size: clamp(1.2rem, 1.5vw, 1.4rem);
          line-height: 1.3;
          font-weight: 500;
          letter-spacing: -0.015em;
        }

        .feature-block p {
          margin: 0;
          font-size: clamp(1rem, 1.2vw, 1.1rem);
          line-height: 1.75;
          color: rgba(247, 248, 251, 0.8);
        }

        @media screen and (max-width: 768px) {
          .home-page {
            gap: 0;
            padding: 0;
          }

          .home-hero {
            width: 100vw;
            max-width: none;
            min-height: 0;
            height: 78vh;
            margin-left: calc(50% - 50vw);
            border-radius: 0;
            overflow: hidden;
          }

          .home-hero-image {
            object-position: center center;
          }

          .home-copy {
            left: 20px;
            bottom: 20px;
            right: 20px;
            max-width: none;
          }

          .home-content {
            padding: 72px 0 80px;
          }

          .home-section-inner {
            width: min(100% - 40px, 560px);
            grid-template-columns: 1fr;
            gap: 48px;
          }

          .placeholder-grid {
            grid-template-columns: 1fr;
          }

          .placeholder-card {
            min-height: 180px;
          }

          .eyebrow {
            margin-bottom: 14px;
          }

          .home-intro h3 {
            font-size: clamp(1.7rem, 6vw, 2.1rem);
            margin-bottom: 18px;
          }

          .supporting-text,
          .feature-block p {
            font-size: 1rem;
            line-height: 1.7;
          }

          .home-feature-stack {
            gap: 32px;
          }

          .feature-block {
            padding-left: 20px;
          }

          .feature-block h4 {
            font-size: 1.2rem;
            margin-bottom: 10px;
          }
        }

        @media screen and (min-width: 769px) {
          .home-hero {
            min-height: 520px;
          }
        }

      .glow-btn {
  position: relative;
  isolation: isolate;
  padding: 18px 38px;
  font: inherit;
  font-size: 1.125rem;
  font-weight: 500;
  color: #0a2740;
  background: rgba(10, 39, 64, 0.04);
  border: 0;
  border-radius: 12px;
  cursor: pointer;
  transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 0.25s;
}

.glow-btn::before {
  content: "";
  position: absolute;
  inset: 0;
  padding: 1px;
  border-radius: inherit;
  background: radial-gradient(
    140px circle at var(--x, 50%) var(--y, 0%),
    #0a2740,
    rgba(10, 39, 64, 0.3) 70%
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}

.glow-btn:hover {
  box-shadow: 0 0 28px -8px rgba(10, 39, 64, 0.6);
}

.glow-btn:active {
  transform: scale(0.97);
}
      }
      `}</style>
    </>
  );
}

export default Home;
