const PostElement = ({ id, isLiked, toggleLike }) => {
  return (
    <div>
      <h3>{id}</h3>
      <button onClick={toggleLike}>{isLiked ? "Liked" : "Not Liked"}</button>
    </div>
  );
};
export default PostElement;
