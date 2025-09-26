import { useState } from "react";
import "./Counter.css";

export function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <div className="counter">
      <h2 className="count">{count}</h2>
      <div className="buttons">
        <button onClick={() => setCount(Math.max(0, count - step))}>−</button>
        <button onClick={() => setCount(count + step)}>+</button>
      </div>
      <div className="step">
        <label>Step:</label>
        <input
          type="number"
          value={step}
          min="1"
          onChange={(e) => setStep(Number(e.target.value) || 1)}
        />
      </div>
    </div>
  );
}
