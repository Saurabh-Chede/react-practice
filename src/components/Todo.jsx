import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, toggleTodo } from "../store/todoSlice";
import { nanoid } from "@reduxjs/toolkit";

function Todo() {
  const [text, setText] = useState("");
  const todos = useSelector((state) => state.todos.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim() === "") return;

    dispatch(
      addTodo({
        id: nanoid(),
        text: text,
        completed: false,
      }),
    );

    setText("");
  };

  return (
    <div>
      <h1>my todo</h1>

      <div>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={handleAdd}>addtodo</button>
      </div>

      <div>
        <ol>
          {todos.map((td) => (
            <li key={td.id}>
              <span
                onClick={() => dispatch(toggleTodo(td.id))}
                style={{
                  textDecoration: td.completed ? "line-through" : "none",
                  cursor: "pointer",
                }}
              >
                {td.text}
              </span>
              <button onClick={() => dispatch(deleteTodo(td.id))}>
                delete
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default Todo;
