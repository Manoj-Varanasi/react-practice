import { useState, useEffect } from "react";
const CountDown = () => {
  const [time, setTime] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  useEffect(() => {
    if (isPaused || time <= 0) return;
    const timer = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);
    // if(time==0)setIsPaused(false)
    return () => clearInterval(timer);
  }, [isPaused, time]);
  return (
    <div>
      <div>
        <span>{Math.floor(time / 60)}</span>:<span>{time % 60}</span>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <input
          value={time}
          type="number"
          placeholder="Enter time in Seconds"
          onChange={(e) => setTime(Number(e.target.value))}
        />
        <button type="submit" onClick={() => setIsPaused(false)}>
          Set Time
        </button>
      </form>
      <button onClick={() => setIsPaused((prev) => !prev)}>
        {isPaused ? "Resume" : "Pause"}
      </button>
      <button
        onClick={() => {
          setTime(0);
          setIsPaused(false);
        }}
      >
        Reset
      </button>
    </div>
  );
};
export default CountDown;
