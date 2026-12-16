import { useState } from "react";
const DynamicDropdown = () => {
  const countries = [
    "",
    "Kiribati",
    "Suriname",
    "Liechtenstein",
    "Djibouti",
    "Kyrgyzstan",
  ];
  const [selectedCountry, setSelectedCountry] = useState("");
  return (
    <>
      <h3>Select a country bro</h3>
      <select
        value={selectedCountry}
        onChange={(e) => setSelectedCountry(e.target.value)}
      >
        {countries.map((each) => {
          return (
            <option
              onClick={() => setSelectedCountry(each)}
              key={each}
              value={each}
            >
              {each === "" ? "Select a country" : each}
            </option>
          );
        })}
      </select>
      <h2>You selected {selectedCountry == "" ? "Select a country" : selectedCountry}</h2>
      <button onClick={() => setSelectedCountry("")}>Reset</button>
    </>
  );
};
export default DynamicDropdown;
