import React, { useState } from "react";

export default function CounterApp() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => c - 1);
  const reset = () => setCount(0);

  let message = "";
  let messageStyle = {};
  if (count < 0) {
    message = "Low Count";
    messageStyle = { color: "red", fontWeight: "bold", marginBottom: "1rem" };
  } else if (count > 10) {
    message = "High Count";
    messageStyle = { color: "green", fontWeight: "bold", marginBottom: "1rem" };
  }

  return (
    <div style={{ textAlign: "center", marginTop: "3rem", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{fontSize: "2.5rem", margin: "0 0 1.5rem", fontWeight: "bold"}}>
        Count: {count}
      </h1>
      {message && (
        <p style={messageStyle}>{message}</p>
      )}
      <div>
        <button style={{ padding: "0.5rem 1.5rem", marginRight: "1rem" }} onClick={decrement}>-</button>
        <button style={{ padding: "0.5rem 1.5rem", marginRight: "1rem" }} onClick={reset}>Reset</button>
        <button style={{ padding: "0.5rem 1.5rem" }} onClick={increment}>+</button>
      </div>
    </div>
  );
}
