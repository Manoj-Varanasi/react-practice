const TodoElement = ({
  name,
  status,
  toggleStatus,
  deleteTodo,
  updateTodo,
}) => (
  <div>
    <h1>{name}</h1>
    <button onClick={toggleStatus}>{status ? "✔" : "✘"}</button>
    <button onClick={deleteTodo}>Delete</button>
    <button onClick={updateTodo}>Update</button>
  </div>
);

export default TodoElement;
