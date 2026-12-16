import { useState } from "react";
const Password = () => {
  const [isHidden, setIsHidden] = useState(false);
  const [password, setPassword] = useState("");

  return (
    <div>
      <input
        type={isHidden ? "password" : "text"}
        onChange={(e) => setPassword(e.target.value)}
        value={password}
      />
      <button onClick={() => setIsHidden((prev) => !prev)}>
        {isHidden ? "Show" : "Hide"}
      </button>
    </div>
  );
};
export default Password;
