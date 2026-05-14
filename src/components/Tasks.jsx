//import navigate
import { useNavigate } from "react-router-dom";
import Button from "./Button";

import { ChevronRightIcon, TrashIcon } from "lucide-react";

function Tasks({ tasks, onTaskClick, onDeleteTask }) {
  const navigate = useNavigate();

  function descobrirTarefa(task) {
    const query = new URLSearchParams();
    query.set("title", task.title);
    query.set("description", task.description);
    navigate(`/task?${query.toString()}`);
  }
  return (
    <ul className="space-y-4 bg-slate-200 rounded-md shadow p-6">
      {tasks.map((task) => (
        <li key={task.id} className="flex gap-2">
          <button
            onClick={() => onTaskClick(task.id)}
            className={`bg-slate-400 w-full text-white p-2 rounded-md text-left ${task.IsCompleted && "line-through"}`}
          >
            {task.title}
          </button>
          <Button
            onClick={() => {
              descobrirTarefa(task);
            }}
          >
            <ChevronRightIcon />
          </Button>
          <Button onClick={() => onDeleteTask(task.id)}>
            <TrashIcon />
          </Button>
        </li>
      ))}
    </ul>
  );
}
export default Tasks;
