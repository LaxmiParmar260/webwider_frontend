import TaskTree from "./components/TaskTree";

function App() {
  // 🔥 Dummy Data (for UI only)
  const tasks = [
    {
      _id: "1",
      name: "Task A",
      status: "Pending",
      dependencies: [],
      category: "Work",
    },
    {
      _id: "2",
      name: "Task B",
      status: "Pending",
      dependencies: ["1"],
      category: "Work",
    },
    {
      _id: "3",
      name: "Task C",
      status: "Done",
      dependencies: ["1"],
      category: "Personal",
    },
    {
      _id: "4",
      name: "Task D",
      status: "Pending",
      dependencies: ["2"],
      category: "Work",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Task Dependency UI
      </h1>

      <TaskTree tasks={tasks} />
    </div>
  );
}

export default App;