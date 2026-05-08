import { useForm } from "react-hook-form";

import API from "../services/api";

import toast from "react-hot-toast";

function CreateTaskModal({
  closeModal,
  refreshTasks,
  projects,
}) {

  const {
    register,
    handleSubmit,
  } = useForm();

  const onSubmit = async (data) => {

    try {

      await API.post(
        "/tasks",
        data
      );

      toast.success(
        "Task created"
      );

      refreshTasks();

      closeModal();

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Failed to create task"
      );
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-lg w-full max-w-md"
      >

        <h2 className="text-2xl font-bold mb-5">
          Create Task
        </h2>

        <input
          type="text"
          placeholder="Task Title"
          className="w-full border p-3 rounded mb-4"
          {...register("title")}
        />

        <textarea
          placeholder="Description"
          className="w-full border p-3 rounded mb-4"
          {...register("description")}
        />

        <select
          className="w-full border p-3 rounded mb-4"
          {...register("priority")}
        >
          <option value="low">
            Low
          </option>

          <option value="medium">
            Medium
          </option>

          <option value="high">
            High
          </option>
        </select>

        <select
          className="w-full border p-3 rounded mb-4"
          {...register("project")}
        >

          {projects.map((project) => (

            <option
              key={project._id}
              value={project._id}
            >
              {project.title}
            </option>

          ))}

        </select>

        <input
          type="date"
          className="w-full border p-3 rounded mb-4"
          {...register("dueDate")}
        />

        <input
          type="text"
          placeholder="Assigned User ID"
          className="w-full border p-3 rounded mb-4"
          {...register("assignedTo")}
        />

        <div className="flex gap-4">

          <button
            type="submit"
            className="bg-black text-white px-5 py-2 rounded"
          >
            Create
          </button>

          <button
            type="button"
            onClick={closeModal}
            className="bg-gray-300 px-5 py-2 rounded"
          >
            Cancel
          </button>

        </div>

      </form>
    </div>
  );
}

export default CreateTaskModal;