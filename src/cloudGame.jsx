import { useState } from "react";

function App() {
  const [clouds, setClouds] = useState([]);
  const [count, setCount] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);

  // Generate 5 peace and 5 thunder clouds
  const startGame = () => {
    let arr = [];

    for (let i = 0; i < 5; i++) {
      arr.push("peace");
      arr.push("thunder");
    }

    arr.sort(() => Math.random() - 0.5);

    setClouds(arr.map((cloud) => ({ type: cloud, opened: false })));
    setCount(0);
    setGameOver(false);
    setWon(false);
  };

  // Handle cloud selection
  const handleClick = (index) => {
    if (gameOver || won || clouds[index].opened) return;

    let updated = [...clouds];

    updated[index].opened = true;

    setClouds(updated);

    if (updated[index].type === "peace") {
      let newCount = count + 1;
      setCount(newCount);

      if (newCount === 3) {
        setWon(true);
      }
    } else {
      setGameOver(true);
    }
  };

  return (
    <div>
      <h1>Peace or Thunder?</h1>

      <h3>Peace clouds found: {count}/3</h3>

      {clouds.map((cloud, index) => (
        <button
          key={index}
          onClick={() => handleClick(index)}
          disabled={cloud.opened || gameOver || won}
        >
          {cloud.opened
            ? cloud.type === "peace"
              ? "☁️"
              : "⛈️"
            : "❓"}
        </button>
      ))}

      <br /><br />

      {gameOver && <h2>Game Over! You found Thunder! 💥</h2>}

      {won && <h2>You Won! 🎉</h2>}

      <button onClick={startGame}>Restart Game</button>
    </div>
  );
}

export default App;