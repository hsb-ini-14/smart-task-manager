import { useSelector } from "react-redux";
import TaskForm from "../components/TAskForm";
import TaskItem from "../components/TaskItem";

const Tasks = () => {
  const tasks = useSelector((state) => state.tasks.tasks);

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl text-heading font-bold mb-4">Tasks</h1>
      <TaskForm />
      <div className="space-y-3">
        {tasks.length === 0 ? (
          <p className="text-center text-body">⛔ No Tasks Yet. ⛔</p>
        ) : (
          tasks.map((task) => <TaskItem key={task.id} task={task} />)
        )}
      </div>
    </div>
  );
};

export default Tasks;
