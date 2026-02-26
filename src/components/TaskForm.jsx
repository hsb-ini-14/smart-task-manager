import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addTask } from "../features/tasks/taskSlice";
import { toast } from "react-toastify";

const TaskForm = () => {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const submitHandler = (data) => {
    if (!data.title.trim()) return;
    dispatch(addTask(data.title));
    toast.success("Task Added");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="flex gap-3 mb-6">
      <input
        {...register("title", { required: true })}
        type="text"
        placeholder="Add a task..."
        className="flex-1 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-decorative"
      />
      {/* {errors.title && <small>Task Cannot be empty.</small>} */}
      <button
        type="submit"
        className="bg-brand text-card font-bold px-5 rounded-xl hover:bg-brandHover transition"
      >
        ADD
      </button>
    </form>
  );
};

export default TaskForm;
