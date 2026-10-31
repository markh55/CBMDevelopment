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
    <div>
      <img src={logo} alt="CBM Development" width="150" align="left" />
      <h1>Welcome to the CBM Website</h1>
      <p>This is a simple home page.</p>
    </div>
  );
}

export default Home;
