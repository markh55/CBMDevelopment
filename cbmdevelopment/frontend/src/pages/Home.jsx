import { useEffect, useState } from "react";
import logo from "../assets/cbm-logo.svg";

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
        <div className="home-copy">
          <h1>Welcome to CBM Development</h1>
          <p>
            We are a team of passionate developers creating amazing web
            applications.
          </p>
        </div>
      </div>

      <style>{`
        .home-page {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
          padding: 32px 24px;
        }

        .home-logo {
          display: block;
        }

        .home-copy {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
        }
      `}</style>
    </>
  );
}

export default Home;
