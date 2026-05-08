import { useForm } from "react-hook-form";

import { useNavigate, Link } from "react-router-dom";

import toast from "react-hot-toast";

import API from "../services/api";

function Signup() {

  const {
    register,
    handleSubmit,
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = async (data) => {

    try {

      await API.post(
        "/auth/register",
        data
      );

      toast.success(
        "Signup successful"
      );

      navigate("/login");

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Signup failed"
      );
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-md"
      >

        <h1 className="text-3xl font-bold mb-6 text-center">
          Signup
        </h1>

        <input
          type="text"
          placeholder="Name"
          className="w-full border p-3 rounded mb-4"
          {...register("name")}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded mb-4"
          {...register("email")}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded mb-4"
          {...register("password")}
        />

        <select
          className="w-full border p-3 rounded mb-4"
          {...register("role")}
        >
          <option value="member">
            Member
          </option>

          <option value="admin">
            Admin
          </option>
        </select>

        <button
          type="submit"
          className="w-full bg-black text-white p-3 rounded"
        >
          Signup
        </button>

        <p className="mt-4 text-center">
          Already have an account?
          <Link
            to="/login"
            className="text-blue-500 ml-2"
          >
            Login
          </Link>
        </p>

      </form>
    </div>
  );
}

export default Signup;