import { useState, useEffect } from "react";
const Clock = () => {
  const [time, setTime] = useState(new Date());
  const [is12HFormat, setIs12HourFormat] = useState(true);
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);
  return (
    <>
      <h5>{time.toLocaleDateString()}</h5>
      <h4>
        {time.toLocaleTimeString("en-US", {
          hour12: is12HFormat,
        })}
      </h4>
      <button onClick={() => setIs12HourFormat((prev) => !prev)}>
        Need hour {is12HFormat ? "24" : "12"} format
      </button>
    </>
  );
};
export default Clock;
