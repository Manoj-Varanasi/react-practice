import { useState } from "react";
// import PostElement from "./components/postElement";
const Like = () => {
  const [isLiked, setIsLiked] = useState(false);
  const [isDisLiked, setIsDisLiked] = useState(false);
  const like = () => {
    setIsLiked((prev) => !prev);
    setIsDisLiked(false);
  };
  const disLike = () => {
    setIsDisLiked((prev) => !prev);
    setIsLiked(false);
  };
  return (
    <div>
      <button onClick={like}>{isLiked ? "L" : "l"}</button>
      <button onClick={disLike}>{isDisLiked ? "D" : "d"}</button>
      <h4>Like : {isLiked ? "1" : "0"}</h4>
      <h4>DisLike : {isDisLiked ? "1" : "0"}</h4>
    </div>
  );
};
export default Like;
