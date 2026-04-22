const TaskItem = ({ task, allTasks }) => {
  // 🔴 Check if blocked
  const isBlocked = task.dependencies.some((depId) => {
    const dep = allTasks.find((t) => t._id === depId);
    return dep?.status === "Pending";
  });

  return (
    <div className="ml-6 mt-4">
      <div
        className={`p-4 rounded-lg shadow flex justify-between items-center
        ${isBlocked ? "bg-gray-300" : "bg-white"}`}
      >
        <div>
          <h2 className="font-semibold">{task.name}</h2>
          <p className="text-sm text-gray-600">
            Status: {task.status}
          </p>
        </div>

        <button
          disabled={isBlocked || task.status === "Done"}
          className={`px-3 py-1 rounded text-white
          ${
            isBlocked
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          Done
        </button>
      </div>

      {/* Children */}
      {task.children?.map((child) => (
        <TaskItem
          key={child._id}
          task={child}
          allTasks={allTasks}
        />
      ))}
    </div>
  );
};

export default TaskItem;