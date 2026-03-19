import React, { useState } from "react";

function App() {

  const [count, setCount] = useState(0);
  const [input, setInput] = useState("");

  const setValue = () => {
    if (input === "") return;
    setCount(Number(input));
  };

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
    setInput("");
  };

  const containerStyle = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "pink",
    fontFamily: "Arial"
  };

  const cardStyle = {
    background: "white",
    padding: "40px",
    borderRadius: "15px",
    width: "350px",
    textAlign: "center",
    boxShadow: "0px 8px 20px rgba(0,0,0,0.3)"
  };

  const inputStyle = {
    padding: "10px",
    width: "90%",
    borderRadius: "5px",
    border: "1px solid gray",
    marginBottom: "10px"
  };

  const buttonStyle = {
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    color: "white",
    width: "100%",
    marginTop: "10px"
  };

  const rowStyle = {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px"
  };

  const smallBtn = {
    width: "48%",
    padding: "12px",
    fontSize: "18px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    background: "#ddd"
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>

        <h2>Counter</h2>

        <h1 style={{ fontSize: "60px", margin: "20px 0" }}>{count}</h1>

        <input
          type="number"
          placeholder="Enter a number"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={inputStyle}
        />

        <button
          style={{ ...buttonStyle, background: "#1e73e8" }}
          onClick={setValue}
        >
          Set Value
        </button>

        <div style={rowStyle}>
          <button style={smallBtn} onClick={decrement}>-</button>
          <button style={smallBtn} onClick={increment}>+</button>
        </div>

        <button
          style={{ ...buttonStyle, background: "#ff3b69" }}
          onClick={reset}
        >
          Reset
        </button>

      </div>
    </div>
  );
}

export default App;