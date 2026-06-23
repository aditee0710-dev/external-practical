import { useState } from "react";
import "./App.css";

function App() {
  const [num, setNum] = useState("");
  const [result, setResult] = useState("");

  const calculateFactorial = () => {
    let fact = 1;

    for (let i = 1; i <= num; i++) {
      fact *= i;
    }

    setResult(`Factorial of ${num} = ${fact}`);
  };

  return (
    <div className="container">
      <h2>Factorial Calculator</h2>

      <input
        type="number"
        placeholder="Enter a number"
        value={num}
        onChange={(e) => setNum(e.target.value)}
      />

      <button onClick={calculateFactorial}>
        Calculate
      </button>

      <h3>{result}</h3>
    </div>
  );
}

export default App;