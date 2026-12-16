import { useState } from "react";
const BookMark = () => {
  const [bookMarks, setBookMarks] = useState([]);
  const [bookMark, setBookMark] = useState({ title: "", url: "" });
  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setBookMarks((prev) => [...prev, bookMark]);
          setBookMark({ title: "", url: "" });
        }}
      >
        <input
          onChange={(e) =>
            setBookMark((prev) => ({ ...prev, title: e.target.value }))
          }
          value={bookMark.title}
          placeholder="title"
        />
        <input
          onChange={(e) =>
            setBookMark((prev) => ({ ...prev, url: e.target.value }))
          }
          value={bookMark.url}
          placeholder="url"
        />
        <button type="submit">Add</button>
      </form>
      {bookMarks.map((each, id) => (
        <div key={id}>
          <a href={each.url} target="_blank">
            {each.title}
          </a>
          <button
            onClick={() => {
              setBookMarks((prev) => prev.filter((each, idx) => idx !== id));
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </>
  );
};
export default BookMark;
