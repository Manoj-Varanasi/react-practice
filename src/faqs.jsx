import { useState } from "react";
const Faqs = () => {
  const [openId, setOpenId] = useState(null);
  const faqs = [
    {
      question: "Why does Luffy want to become the Pirate King?",
      answer: "Because becoming the King of Food wasn't an option. 🍖",
    },
    {
      question: "What is Zoro's greatest weakness?",
      answer:
        "Google Maps. Bro gets lost even when walking in a straight line. 🗺️",
    },
    {
      question: "Why does Sanji never fight women?",
      answer: "His legs are strong, but his gentleman code is stronger. 🚬",
    },
    {
      question: "What is Usopp's biggest superpower?",
      answer: "Turning a tiny lie into a worldwide historical event. 🤥",
    },
    {
      question: "Why does Chopper get angry when someone compliments him?",
      answer: "He's embarrassed, not happy! Stop making him blush! 🦌",
    },
  ];
  return (
    <div>
      <h1>Faqs</h1>
      {faqs.map((each, id) => {
        if (id === openId) {
          return (
            <div>
              <h3>{each.question}</h3>
              <p>{each.answer}</p>
            </div>
          );
        } else
          return (
            <h5 onClick={() => setOpenId(openId === id ? null : id)}>
              {each.question}
            </h5>
          );
      })}
    </div>
  );
};
export default Faqs;
