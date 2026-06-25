import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/actions";

function AddTask() {
  const [text, setText] = useState("");

  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!text) return;

    dispatch(
      addTask({
        id: Date.now(),
        description: text,
        isDone: false,
      })
    );

    setText("");
  };

  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "20px",
        marginBottom: "25px",
        boxShadow:
          "0 8px 25px rgba(0,0,0,0.08)",
      }}
    >
      <input
        value={text}
        placeholder="Add a new task..."
        onChange={(e) =>
          setText(e.target.value)
        }
        style={{
          width: "75%",
          padding: "14px",
          borderRadius: "10px",
          border: "1px solid #ddd",
          marginRight: "10px",
        }}
      />

      <button
        onClick={handleAdd}
        style={{
          padding: "14px 20px",
          background: "#8b5cf6",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Add Task
      </button>
    </div>
  );
}

export default AddTask;