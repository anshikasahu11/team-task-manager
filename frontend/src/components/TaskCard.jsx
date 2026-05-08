import API from "../services/api";

import toast from "react-hot-toast";

function TaskCard({
  task,
  refreshTasks,
}) {

  const getStatusColor = () => {

    if (task.status === "completed") {
      return "bg-green-500";
    }

    if (task.status === "in-progress") {
      return "bg-yellow-500";
    }

    return "bg-red-500";
  };

  const updateStatus = async (newStatus) => {

    try {

      await API.put(
        `/tasks/${task._id}`,
        {
          status: newStatus,
        }
      );

      toast.success(
        "Task updated"
      );

      refreshTasks();

    } catch (error) {

      toast.error(
        "Failed to update task"
      );
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-5">

      <div className="flex items-center justify-between mb-3">

        <h2 className="text-xl font-bold">
          {task.title}
        </h2>

        <span
          className={`text-white text-sm px-3 py-1 rounded ${getStatusColor()}`}
        >
          {task.status}
        </span>

      </div>

      <p className="text-gray-600 mb-4">
        {task.description}
      </p>

      <div className="text-sm text-gray-500 mb-4">

        <p>
          Assigned To:
          {" "}
          {task.assignedTo?.name}
        </p>

        <p className="mt-1">
          Priority:
          {" "}
          {task.priority}
        </p>

      </div>

      <select
        value={task.status}
        onChange={(e) => updateStatus(e.target.value)}
        className="w-full border p-2 rounded"
      >

        <option value="todo">
          Todo
        </option>

        <option value="in-progress">
          In Progress
        </option>

        <option value="completed">
          Completed
        </option>

      </select>

    </div>
  );
}

export default TaskCard;