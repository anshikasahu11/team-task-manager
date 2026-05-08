import { useForm } from "react-hook-form";

import API from "../services/api";

import toast from "react-hot-toast";

function CreateProjectModal({
  closeModal,
  refreshProjects,
}) {

  const {
    register,
    handleSubmit,
  } = useForm();

  const onSubmit = async (data) => {

    try {

      await API.post(
        "/projects",
        {
          ...data,
          members: [],
        }
      );

      toast.success(
        "Project created"
      );

      refreshProjects();

      closeModal();

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Failed to create project"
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
          Create Project
        </h2>

        <input
          type="text"
          placeholder="Project Title"
          className="w-full border p-3 rounded mb-4"
          {...register("title")}
        />

        <textarea
          placeholder="Description"
          className="w-full border p-3 rounded mb-4"
          {...register("description")}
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

export default CreateProjectModal;