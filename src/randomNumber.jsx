import { useState } from "react";
const RandomNumber = () => {
  const [number, setNumber] = useState(Math.ceil(Math.random() * 100));
  const [nums, setNums] = useState([]);
  return (
    <>
      <h4>{number}</h4>
      <button
        onClick={() => {
          setNums((prev) => [...prev, number]);
          setNumber(Math.ceil(Math.random() * 100));
        }}
      >
        Reset
      </button>
      {nums.map((each, idx) => (
        <p key={idx}>{each}</p>
      ))}
    </>
  );
};
export default RandomNumber;
