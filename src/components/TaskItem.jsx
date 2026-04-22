import React from "react";
import { useState } from "react";

const TaskItem = ({ task, allTasks, onDone }) => {
  const [hovered, setHovered] = useState(null);

  // 🔴 Check if blocked
  const isBlocked = task.dependencies.some((depId) => {
    const dep = allTasks.find((t) => t._id === depId);
    return dep?.status === "Pending";
  });

  // 🔵 dependencies
  const isDependency = hovered?.dependencies?.includes(task._id);

  // 🟠 children
  const isChild = hovered?.children?.includes(task._id);

  return (
    <div className="ml-4 mt-2">
      <div
        onMouseEnter={() => setHovered(task)}
        onMouseLeave={() => setHovered(null)}
        className={`p-3 rounded flex justify-between items-center
        ${isBlocked ? "bg-gray-300" : "bg-white"}
        ${isDependency ? "border-2 border-blue-500" : ""}
        ${isChild ? "border-2 border-orange-400" : ""}
        shadow`}
      >
        <span>
          {task.name} ({task.status})
        </span>

        <button
          disabled={isBlocked || task.status === "Done"}
          onClick={() => onDone(task._id)}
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

      {/* children recursively */}
      {task.children?.map((child) => (
        <TaskItem
          key={child._id}
          task={child}
          allTasks={allTasks}
          onDone={onDone}
        />
      ))}
    </div>
  );
};

export default TaskItem;