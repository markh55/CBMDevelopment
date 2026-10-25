import { useEffect, useState } from "react";
import logo from "./assets/cbm-logo.svg";

function App() {
  const [work, setWork] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/work/")
      .then((res) => res.json())
      .then((data) => setWork(data));
  }, []);

  return (
    <div>
      <img src={logo} alt="CBM Development" width="150" align="left" />
      {work.map((item) => (
        <h2 key={item.id}>{item.title}</h2>
      ))}
    </div>
  );
}

export default App;
