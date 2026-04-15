import { Route, Routes } from "react-router-dom";
import "./App.css";
import Note from "./components/Note";
import Cart from "./components/Cart";
import Mock from "./components/Mock";
import Hook from "./components/Hook";

function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div>
        <Routes>
          <Route path="/" element={<Note />} />
          <Route path="cart" element={<Cart />} />
          <Route path="mock" element={<Mock />} />
          <Route path="hook" element={<Hook />} />
          
        </Routes>
      </div>
    </div>
  );
}

export default App;
