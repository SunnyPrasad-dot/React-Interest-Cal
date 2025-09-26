import React, { useState } from "react";
import "./Togal.css";
export function ToggleMessage() {
  const [isVisible, setIsVisible] = useState(false);

  function toggleVisibility() {
    setIsVisible(!isVisible);
  }

  return (
    <div>
      <button onClick={toggleVisibility}>
        {isVisible ? "Hide" : "Show"}
      </button>
      {isVisible && <p>Hello, welcome to React state management!</p>}
    </div>
  );
}
