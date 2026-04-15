import {  useReducer, useState } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return [...state, { id: Date.now(), text: action.payload }];
    case "DELETE_TODO":
      return state.filter((todo) => todo.id !== action.payload);

    default:
      return state;
  }
}

function Note() {
  const [todos, dispatch] = useReducer(reducer, []);
  const [text, setText] = useState("");

  const handleTodo = () => {
    if(text.trim() === '') return
    dispatch({
      type: "ADD_TODO",
      payload: text,
    });

    setText("");
  };

  return (
    <div>
      <h1>todo note</h1>
      <div>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="enter text"
        />
        <button onClick={handleTodo}>add todo</button>
      </div>

      <div>
        <ol>
          {todos.map((todo) => (
            <li key={todo.id}>
              {todo.text}
              <button
                onClick={() =>
                  dispatch({ type: "DELETE_TODO", payload: todo.id })
                }
              >
                delete
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default Note;
