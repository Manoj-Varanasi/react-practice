import { useState, useEffect } from "react";
import "./timer.css";
const Timer = () => {
  const [time, setTime] = useState(0);
  const [timerOn, setTimerOn] = useState(false);
  const [isLight, setIsLight] = useState(false);
  useEffect(() => {
    if (!timerOn) return;

    const timer = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timerOn]);

  const resetTimer = () => {
    setTimerOn(false);
    setTime(0);
  };

  return (
    <div className={`timer-app ${isLight ? "light" : "dark"}`}>
      <div className="timer-card">
        <h1 className="timer-title">STOPWATCH</h1>

        <h2 className="timer-display">
          {String(Math.floor(time / 60)).padStart(2, "0")}:
          {String(time % 60).padStart(2, "0")}
        </h2>

        <div className="timer-controls">
          <button
            className="control-btn primary-btn"
            onClick={() => setTimerOn(!timerOn)}
          >
            {timerOn ? "Pause" : "Start"}
          </button>

          <button className="control-btn secondary-btn" onClick={resetTimer}>
            Reset
          </button>
        </div>

        <button onClick={() => setIsLight((prev) => !prev)}>
          Toggle Theme
        </button>
      </div>
    </div>
  );
};

export default Timer;
