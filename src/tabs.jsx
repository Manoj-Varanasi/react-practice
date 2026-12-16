import { useState } from "react";

function Tabs() {
  const tabs = [
    { title: "Home", content: "Welcome to the home page." },
    { title: "About", content: "Information about the company and team." },
    { title: "Contact", content: "Reach us at contact@example.com." },
  ];

  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <h2>Tabs</h2>
      <div>
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
          >
            {tab.title}
          </button>
        ))}
      </div>
      <p>{tabs[activeTab].content}</p>
    </div>
  );
}

export default Tabs;
