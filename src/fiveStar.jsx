import { useState } from "react";

function FiveStar() {
  const [rating, setRating] = useState(0);

  return (
    <div>
      {[1, 2, 3, 4, 5].map((each) => (
        <span key={each} onClick={() => setRating(each)}>
          {rating >= each ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
}

export default FiveStar;
