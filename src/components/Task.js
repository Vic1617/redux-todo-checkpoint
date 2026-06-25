import React, { useState } from "react";

import { useDispatch } from "react-redux";

import {
  toggleTask,
  editTask,
} from "../redux/actions";

function Task({ task }) {
  const dispatch = useDispatch();

  const [editing, setEditing] =
    useState(false);

  const [text, setText] = useState(
    task.description
  );

  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        marginBottom: "15px",
        borderRadius: "15px",
        boxShadow:
          "0 6px 20px rgba(0,0,0,0.07)",
      }}
    >
      {editing ? (
        <>
          <input
            value={text}
            onChange={(e) =>
              setText(e.target.value)
            }
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "10px",
            }}
          />

          <button
            onClick={() => {
              dispatch(
                editTask(task.id, text)
              );

              setEditing(false);
            }}
          >
            Save
          </button>
        </>
      ) : (
        <>
          <h3
            style={{
              color: task.isDone
                ? "#9ca3af"
                : "#111827",

              textDecoration:
                task.isDone
                  ? "line-through"
                  : "none",
            }}
          >
            {task.description}
          </h3>

          <p
            style={{
              color: task.isDone
                ? "#10b981"
                : "#f59e0b",
            }}
          >
            {task.isDone
              ? "Completed"
              : "In Progress"}
          </p>

          <button
            onClick={() =>
              dispatch(
                toggleTask(task.id)
              )
            }
            style={{
              marginRight: "10px",
            }}
          >
            {task.isDone
              ? "Undo"
              : "Done"}
          </button>

          <button
            onClick={() =>
              setEditing(true)
            }
          >
            Edit
          </button>
        </>
      )}
    </div>
  );
}

export default Task;