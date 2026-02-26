import { useDispatch } from "react-redux";
import { deleteTask, toggleTask } from "../features/tasks/taskSlice";
import { toast } from "react-toastify";

const TaskItem = ({ task }) => {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center justify-between bg-card p-4 rounded-xl shadow-sm">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => dispatch(toggleTask(task.id))}
          className="w-5 h-5"
        />
        <span
          className={`font-semibold ${task.completed ? "line-through text-taskActiveText" : "text-heading"}`}
        >
          {task.title}
        </span>
      </div>
      <button
        onClick={() => {
          dispatch(deleteTask(task.id));
          toast.info("Task deleted");
        }}
        className="text-red-500 hover:text-red-700 font-bold"
      >
        Delete
      </button>
    </div>
  );
};

export default TaskItem;
