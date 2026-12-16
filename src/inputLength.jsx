import { useState } from "react";
const InputLength = () => {
  const [length, setLength] = useState(0);
  const [inputText, setInputText] = useState("");
  return (
    <div>
      <input
        onChange={(e) => {
          if (e.target.value.length <= 200) {
            setInputText(e.target.value);
            setLength(e.target.value.length);
          }
        }}
        value={inputText}
      />
      <h1>{length}</h1>
    </div>
  );
};
export default InputLength;
