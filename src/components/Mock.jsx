import { useState } from "react";

function Mock() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const addTodo = () => {
    if(text.trim() === '') return
    setTodos([...todos, text]);
    setText("");
  };

  return (
    <div>
      <input type="text" value={text} id="text" onChange={handleChange} />
      <button onClick={addTodo}>onclick</button>
      <div>
        {todos.map((todo,index)=>(
              <li key={index}>{todo}</li>
        ))}
      </div>
    </div>
  );
}

export default Mock;
