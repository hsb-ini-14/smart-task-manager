import { useSelector } from "react-redux";
import StatCard from "../components/StatCard";

const Dashboard = () => {
  const tasks = useSelector((state) => state.tasks.tasks);

  const completed = tasks.filter((t) => t.completed).length;

  const pending = tasks.length - completed;

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-heading">Welcome Back 🖐️</h1>
        <p className="text-body text-base">
          Here's your productivity summary for today
        </p>
      </div>
      {/* StatCard grid */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Tasks" value={tasks.length} />
        <StatCard title="Completed" value={completed} />
        <StatCard title="Pending" value={pending} />
        <StatCard
          title="Productivity Score"
          value={
            tasks.length
              ? `${Math.round((completed / tasks.length) * 100)}%`
              : "0%"
          }
        />
      </div>
      {/* Placeholder Section */}
      <div className="bg-card rounded-2xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-2">Today’s Focus</h2>
        <p className="text-gray-500">Your upcoming tasks will appear here.</p>
      </div>
    </div>
  );
};

export default Dashboard;

// PlaceHolder section imp
