import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let id;

    if (running) {
      id = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    // Clear interval when stopped or when unmounting
    return () => clearInterval(id);
  }, [running]);

  const format = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const handleStart = () => setRunning(true);
  const handleStop = () => setRunning(false);

  const handleReset = () => {
    setRunning(false);
    setSeconds(0);
  };

  return (
    <div className="main">
      <div className="card">
        <h1>Stopwatch</h1>

        <p>Time: {format(seconds)}</p>

        <button onClick={running ? handleStop : handleStart}>
          {running ? "Stop" : "Start"}
        </button>

        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}
