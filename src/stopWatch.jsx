import { useState, useEffect } from "react";
const StopWatch = () => {
  const [time, setTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => setTime((prev) => prev + 1), 1000);
    return () => clearInterval(timer);
  }, [isPaused]);
  const resetTime = () => {
    setTime(0);
    setIsPaused(true);
  };
  return (
    <div>
      <>
        <span>{Math.floor(time / 60)}</span>
        <span>{time % 60}</span>
      </>
      <button onClick={() => setIsPaused((prev) => !prev)}>
        {isPaused ? "Resume" : "Pause"}
      </button>
      <button onClick={resetTime}>Reset</button>
    </div>
  );
};
export default StopWatch;
