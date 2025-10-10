import { useState, useEffect } from "react";

export function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [targetTime, setTargetTime] = useState(10);

  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning]);

  useEffect(() => {
    if (seconds === targetTime) {
      const audio = new Audio("/audio.mp3");
      audio.play().catch((err) => console.warn("Sound blocked:", err));
    }
  }, [seconds, targetTime]);

  const reset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <div className="stopwatch-container">
      <h1>⏱ Stopwatch</h1>
      <h2>{seconds}s</h2>

      <div className="btn-group">
        <button onClick={() => setIsRunning(true)}>Start</button>
        <button onClick={() => setIsRunning(false)}>Stop</button>
        <button onClick={reset}>Reset</button>
      </div>

      <div className="input-group">
        <label>
          Target Time:
          <input
            type="number"
            value={targetTime}
            onChange={(e) => setTargetTime(Number(e.target.value))}
          />
          sec
        </label>
      </div>

      {/* --- Minimal CSS --- */}
      <style>{`
        body {
          background: #0f172a;
          font-family: 'Poppins', sans-serif;
        }

        .stopwatch-container {
          text-align: center;
          color: #e2e8f0;
          margin-top: 60px;
        }

        h1 {
          font-size: 2rem;
          margin-bottom: 8px;
          color: #38bdf8;
        }

        h2 {
          font-size: 1.5rem;
          margin-bottom: 20px;
          color: #facc15;
        }

        .btn-group button {
          background: #1e293b;
          color: #e2e8f0;
          border: 1px solid #38bdf8;
          border-radius: 6px;
          margin: 5px;
          padding: 10px 18px;
          font-size: 15px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-group button:hover {
          background: #38bdf8;
          color: #0f172a;
        }

        .input-group {
          margin-top: 15px;
        }

        .input-group input {
          margin-left: 8px;
          padding: 6px 10px;
          border-radius: 5px;
          border: 1px solid #38bdf8;
          background: #1e293b;
          color: #e2e8f0;
          width: 60px;
          text-align: center;
        }

        .input-group label {
          font-size: 15px;
        }
      `}</style>
    </div>
  );
}
