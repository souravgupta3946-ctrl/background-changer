import { useState } from "react";
import "./App.css";

function App() {
  const [background, setBackground] = useState("olive");

  return (
    <div
      className="container-fluid min-vh-100"
      style={{ backgroundColor: background }}
    >
      <button type="button" className="btn btn-primary" onClick={()=>setBackground("blue")}>
        Blue
      </button>
      <button type="button" className="btn btn-secondary" onClick={()=>setBackground("black")}>
        Dark
      </button>
      <button type="button" className="btn btn-success" onClick={()=>setBackground("green")}>
        Green
      </button>
      <button type="button" className="btn btn-danger" onClick={()=>setBackground("red")}>
        Red
      </button>
      <button type="button" className="btn btn-warning" onClick={()=>setBackground("yellow")}>
        Yellow
      </button>
      <button type="button" className="btn btn-light" onClick={()=>setBackground("white")}>
        Light
      </button>
      
    </div>
  );
}

export default App;
