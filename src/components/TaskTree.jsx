import TaskItem from "./TaskItem";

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

const TaskTree = ({ tasks }) => {
  const tree = buildTree(tasks);

  return (
    <div className="max-w-2xl mx-auto">
      {tree.map((task) => (
        <TaskItem key={task._id} task={task} allTasks={tasks} />
      ))}
    </div>
  );
};

export default TaskTree;