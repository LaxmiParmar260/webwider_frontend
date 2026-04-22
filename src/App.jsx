import { useEffect, useState } from "react";
import { fetchTasks, markTaskDone } from "./services/api";
import TaskTree from "./components/TaskTree";


function App() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    const res = await fetchTasks();
    setTasks(res.data);
  };

  // OPTIMISTIC UPDATE
  const handleDone = async (id) => {
    const prevTasks = [...tasks];

    // Optimistic UI update
    setTasks((prev) =>
      prev.map((t) =>
        t._id === id ? { ...t, status: "Done" } : t
      )
    );

    try {
      await markTaskDone(id);
    } catch (err) {
      //  rollback
      setTasks(prevTasks);

      setError(
        err.response?.data?.blockingTasks?.join(", ") ||
          "Cannot complete task"
      );

      setTimeout(() => setError(""), 3000);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Task Dependency Tree</h1>

      {error && (
        <div className="bg-red-500 text-white p-2 mb-3 rounded">
          {error}
        </div>
      )}

      <TaskTree tasks={tasks} onDone={handleDone} />
    </div>
  );
}

export default App;