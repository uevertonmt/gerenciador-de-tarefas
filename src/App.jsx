import { useState } from "react";
import Tasks from "./components/Tasks";
import AddTasks from "./components/AddTasks";
// importar o uuid
import { v4 as uuidv4 } from "uuid";
//importar tailwind
import { useEffect } from "react";
import H1 from "./components/H1";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("listaDeTarefas");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("listaDeTarefas", JSON.stringify(tasks));
  }, [tasks]);
  useEffect(() => {
    const fetchTasks = async () => {
      //chamar api
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=5",
        {
          method: "GET",
        },
      );

      //pegar os dados que ela retorna
      const data = await response.json();
      //armazenas e persistir o dados nos states
      setTasks(data);
    };
    //fetchTasks();
  }, []);
  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) => {
      // preciso atualizar esta tarefa
      if (task.id === taskId) {
        return { ...task, IsCompleted: !task.IsCompleted };
      }
      //nao preciso atualizar esta tarefa
      return task;
    });
    setTasks(newTasks);
  }
  function onDeleteTask(taskId) {
    const newTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(newTasks);
  }

  function onAddTask(title, description) {
    const newTask = {
      id: uuidv4(),
      title,
      description: description,
      IsCompleted: false,
    };
    setTasks([...tasks, newTask]);
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <H1>Gerenciador de Tarefas</H1>
        <AddTasks onAddTask={onAddTask} />
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteTask={onDeleteTask}
        />
      </div>
    </div>
  );
}

export default App;
