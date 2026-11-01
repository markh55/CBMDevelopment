import { useEffect, useState } from "react";
import logo from "../assets/cbm-logo.svg";
import hero from "../assets/hero.png";

function Home() {
  const [, setWork] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/work/")
      .then((response) => response.json())
      .then((data) => setWork(data));
  }, []);

  return (
    <>
      <div className="home-page">
        <img
          src={logo}
          alt="CBM Development"
          width="150"
          className="home-logo"
        />

        <div className="home-hero">
          <img
            src={hero}
            alt="CBM Development Hero"
            className="home-hero-image"
          />

          <div className="home-copy">
            <h1>Welcome to CBM Development</h1>
            <p>
              We are a team of passionate developers creating amazing web
              applications.
            </p>
          </div>
        </div>
      </div>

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
        }

        @media screen and (min-width: 769px) {
          .home-hero {
            min-height: 520px;
          }
        }
      `}</style>
    </>
  );
}

export default Home;
