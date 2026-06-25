import React from "react";

import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#fdf2f8,#ede9fe)",
        padding: "50px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#5b21b6",
            marginBottom: "10px",
          }}
        >
          My To Do List
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#6b7280",
            marginBottom: "40px",
          }}
        >
          Stay organized and productive
        </p>

        <AddTask />

        <ListTask />
      </div>
    </div>
  );
}

export default App;