import { useState } from "react";
//importar o input do shadcn

import Input from "./input";

function AddTasks(props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleAddTask() {
    if (title.trim() !== "") {
      props.onAddTask(title, description);
      setTitle("");
      setDescription("");
    }
  }

  return (
    <div className="space-y-4 bg-slate-200 rounded-md shadow p-6 flex flex-col">
      <Input
        type="text"
        placeholder="Título da tarefa"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Input
        type="text"
        placeholder="Descrição da tarefa"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button
        onClick={handleAddTask}
        className="bg-slate-500 text-white px-4 py-2 rounded-md font-medium"
      >
        Adicionar
      </button>
    </div>
  );
}

export default AddTasks;
