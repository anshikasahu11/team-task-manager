import { useForm } from "react-hook-form";

import { useContext } from "react";

import { useNavigate, Link } from "react-router-dom";

import toast from "react-hot-toast";

import API from "../services/api";

import { AuthContext } from "../context/AuthContext";

function Login() {

  const {
    register,
    handleSubmit,
  } = useForm();

  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const onSubmit = async (data) => {

    try {

      const response = await API.post(
        "/auth/login",
        data
      );

      login(
        response.data.user,
        response.data.token
      );

      toast.success("Login successful");

      navigate("/");

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Login failed"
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
          Login
        </h1>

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

        <button
          type="submit"
          className="w-full bg-black text-white p-3 rounded"
        >
          Login
        </button>

        <p className="mt-4 text-center">
          Don't have an account?
          <Link
            to="/signup"
            className="text-blue-500 ml-2"
          >
            Signup
          </Link>
        </p>

      </form>
    </div>
  );
}

export default Login;