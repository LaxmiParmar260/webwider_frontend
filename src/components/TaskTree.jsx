import React from "react";
import TaskItem from "./TaskItem";

// Convert flat → nested tree
const buildTree = (tasks) => {
  const map = {};
  tasks.forEach((t) => (map[t._id] = { ...t, children: [] }));

  const roots = [];

  tasks.forEach((task) => {
    if (task.dependencies.length === 0) {
      roots.push(map[task._id]);
    } else {
      task.dependencies.forEach((depId) => {
        if (map[depId]) {
          map[depId].children.push(map[task._id]);
        }
      });
    }
  });

  return roots;
};

const TaskTree = ({ tasks, onDone }) => {
  const tree = buildTree(tasks);

  return (
    <div>
      {tree.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          allTasks={tasks}
          onDone={onDone}
        />
      ))}
    </div>
  );
};

export default TaskTree;