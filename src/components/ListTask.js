import React from "react";
import {
  useSelector,
  useDispatch,
} from "react-redux";

import Task from "./Task";
import { setFilter } from "../redux/actions";

function ListTask() {
  const dispatch = useDispatch();

  const tasks = useSelector(
    (state) => state.tasks
  );

  const filter = useSelector(
    (state) => state.filter
  );

  const filteredTasks =
    filter === "DONE"
      ? tasks.filter(
          (task) => task.isDone
        )
      : filter === "NOT_DONE"
      ? tasks.filter(
          (task) => !task.isDone
        )
      : tasks;

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <button
          onClick={() =>
            dispatch(
              setFilter("ALL")
            )
          }
        >
          All
        </button>

        <button
          onClick={() =>
            dispatch(
              setFilter("DONE")
            )
          }
        >
          Done
        </button>

        <button
          onClick={() =>
            dispatch(
              setFilter("NOT_DONE")
            )
          }
        >
          Not Done
        </button>
      </div>

      {filteredTasks.map((task) => (
        <Task
          key={task.id}
          task={task}
        />
      ))}
    </>
  );
}

export default ListTask;