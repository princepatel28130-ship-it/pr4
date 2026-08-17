import { useState } from "react";

function ColorChange() {
  const [color, setColor] = useState("white");

  return (
    <div
      style={{
        backgroundColor: color,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1>Color Change App</h1>

      <h2>Selected Color: {color}</h2>

      <div>
        <button onClick={() => setColor("red")}>Red</button>
        <button onClick={() => setColor("green")}>Green</button>
        <button onClick={() => setColor("blue")}>Blue</button>
        <button onClick={() => setColor("yellow")}>Yellow</button>
        <button onClick={() => setColor("purple")}>Purple</button>
      </div>
    </div>
  );
}

export default ColorChange;