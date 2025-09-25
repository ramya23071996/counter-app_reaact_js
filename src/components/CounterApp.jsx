import React, { useState } from "react";

export default function CounterApp() {
  const [count, setCount] = useState(0);

  let message = "";
  let style = {};
  if (count < 0) {
    message = "Low Count";
    style = { color: "red", fontWeight: "bold", marginBottom: "1rem" };
  } else if (count > 10) {
    message = "High Count";
    style = { color: "green", fontWeight: "bold", marginBottom: "1rem" };
  }

  return (
    <div style={{ textAlign: "center", marginTop: "3rem", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ fontSize: "2.2rem", fontWeight: "bold" }}>Count: {count}</h1>
      {message && <p style={style}>{message}</p>}
      <div>
        <button style={{ marginRight: "1rem", padding: "0.5rem 1.5rem" }} onClick={() => setCount(count - 1)}>-</button>
        <button style={{ marginRight: "1rem", padding: "0.5rem 1.5rem" }} onClick={() => setCount(0)}>Reset</button>
        <button style={{ padding: "0.5rem 1.5rem" }} onClick={() => setCount(count + 1)}>+</button>
      </div>
    </div>
  );
}
