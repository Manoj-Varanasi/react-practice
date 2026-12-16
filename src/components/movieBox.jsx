const MovieBox = ({
  title,
  overview,
  poster_path,
  release_date,
  original_language,
  vote_average,
  isStarred,
  toggleStar,
}) => (
  <div>
    <img src={`https://image.tmdb.org/t/p/w500${poster_path}`} alt={title} />
    <h1>{title}</h1>
    <p>{overview}</p>
    <p>{release_date}</p>
    <p>{original_language}</p>
    <p>{vote_average}</p>
    <button onClick={toggleStar}>{isStarred ? "★" : "☆"}</button>
  </div>
);
export default MovieBox;
