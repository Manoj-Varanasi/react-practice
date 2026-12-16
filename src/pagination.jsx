import { useState } from "react";
const Pagination = () => {
  const items = [
    "Alabasta",
    "Bounty",
    "Chopper",
    "Devil Fruit",
    "Enies Lobby",
    "Franky",
    "Grand Line",
    "Haki",
    "Impel Down",
    "Jolly Roger",
    "Kaido",
    "Log Pose",
    "Marineford",
    "Nakama",
    "One Piece",
    "Poneglyph",
    "Queen",
    "Red Line",
    "Straw Hat",
    "Thousand Sunny",
  ];
  const addItems = (idx) => {
    const list = [];
    for (let i = idx * 5; i < (idx + 1) * 5; i++) {
      list.push(items[i]);
    }
    return list;
  };
  const [currList, setCurrList] = useState(addItems(0));
  const [item, setItem] = useState(0);
  return (
    <>
      {currList.map((each, idx) => (
        <h4 key={idx}>{each}</h4>
      ))}
      <button
        onClick={() => {
          if (item > 0) {
            setItem((prev) => prev - 1);
            setCurrList(addItems(item - 1));
          }
        }}
      >
        Prev
      </button>
      <button
        onClick={() => {
          if (item < 3) {
            setItem((prev) => prev + 1);
            setCurrList(addItems(item + 1));
          }
        }}
      >
        Post
      </button>
    </>
  );
};
export default Pagination;
