import { useState } from "react";
import TodoElement from "./components/todoElement.jsx";

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [hName, setHName] = useState("");
  const [hPriority, setHPriority] = useState("");

  const addTodo = () => {
    if (!hName.trim() || !hPriority || hPriority < 1 || hPriority > 5) return;

    setTodos([
      ...todos,
      {
        name: hName,
        priority: Number(hPriority),
        status: false,
      },
    ]);

    setHName("");
    setHPriority("");
  };

  const toggleStatus = (todo) => {
    setTodos(
      todos.map((each) =>
        each === todo ? { ...each, status: !each.status } : each,
      ),
    );
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const updateTodo = (index) => {
    const name = prompt("Enter updated todo:");
    setTodos(() =>
      todos.map((each, idx) => {
        if (idx == index) {
          return { ...each, name: name };
        } else {
          return each;
        }
      }),
    );
  };

  const sortedTodos = [...todos].sort(
    (a, b) => Number(a.status) - Number(b.status) || b.priority - a.priority,
  );

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          addTodo();
        }}
      >
        <input
          placeholder="Todo name"
          value={hName}
          onChange={(e) => setHName(e.target.value)}
        />

        <input
          type="number"
          min="1"
          max="5"
          placeholder="Priority (1-5)"
          value={hPriority}
          onChange={(e) => setHPriority(e.target.value)}
        />

        <button>Add</button>
      </form>

      {sortedTodos.map((each, index) => (
        <TodoElement
          key={index}
          name={each.name}
          priority={each.priority}
          status={each.status}
          toggleStatus={() => toggleStatus(each)}
          deleteTodo={() => deleteTodo(todos.indexOf(each))}
          updateTodo={() => updateTodo(todos.indexOf(each))}
        />
      ))}
    </div>
  );
};

export default Todo;