import { useState, useEffect } from "react";
import MovieBox from "./components/movieBox.jsx";
const MovieApplication = () => {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [movieName, setMovieName] = useState("");
  const [onlyStarred, setOnlyStarred] = useState(false);
  useEffect(() => {
    const getMovies = async () => {
      const apiResult = await fetch(
        "https://api.themoviedb.org/3/movie/popular",
        {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
          },
        },
      );
      const data = await apiResult.json();
      const updatedMovies = data.results.map((item) => ({
        ...item,
        isStarred: false,
      }));
      setMovies(updatedMovies);
      setFilteredMovies(updatedMovies);
    };
    getMovies();
  }, []);
  useEffect(() => {
    const updatedMovies = movies.filter(
      (each) =>
        each.title.toLowerCase().includes(movieName.toLowerCase()) &&
        (!onlyStarred || each.isStarred),
    );
    setFilteredMovies(updatedMovies);
  }, [movieName, onlyStarred, movies]);
  const toggleStar = (id) => {
    const updatedMovies = movies.map((item) =>
      item.id === id ? { ...item, isStarred: !item.isStarred } : item,
    );
    setMovies(updatedMovies);
  };
  return (
    <div>
      <h1>Fking Movies</h1>
      <button
        onClick={() => {
          setOnlyStarred((s) => !s);
        }}
      >
        {onlyStarred ? "★" : "☆"}
      </button>
      <input onChange={(e) => setMovieName(e.target.value)} value={movieName} />
      {filteredMovies.map((each) => (
        <MovieBox
          key={each.id}
          {...each}
          toggleStar={() => toggleStar(each.id)}
        />
      ))}
    </div>
  );
};
export default MovieApplication;
