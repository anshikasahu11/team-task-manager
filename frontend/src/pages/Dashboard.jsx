import { useEffect, useState, useContext } from "react";

import API from "../services/api";

import { AuthContext } from "../context/AuthContext";

import ProjectCard from "../components/ProjectCard";

import TaskCard from "../components/TaskCard";

import CreateProjectModal from "../components/CreateProjectModal";

import CreateTaskModal from "../components/CreateTaskModal";

import toast from "react-hot-toast";

import StatsCard from "../components/StatsCard";

import TaskChart from "../components/TaskChart";

function Dashboard() {

  const { user, token, logout } = useContext(AuthContext);

  const [projects, setProjects] = useState([]);

  const [tasks, setTasks] = useState([]);

  const [loading, setLoading] = useState(true);

  const [showProjectModal, setShowProjectModal] = useState(false);

  const [showTaskModal, setShowTaskModal] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");

  const [statusFilter, setStatusFilter] = useState("all");

  const completedTasks = tasks.filter(
  (task) => task.status === "completed"
 ).length;

 const pendingTasks = tasks.filter(
  (task) => task.status !== "completed"
 ).length;

 const filteredTasks = tasks.filter((task) => {

  const matchesSearch =
    task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

  const matchesStatus =
    statusFilter === "all"
      ? true
      : task.status === statusFilter;

  return matchesSearch && matchesStatus;
});

  useEffect(() => {

    fetchDashboardData();

  }, []);

  const fetchDashboardData = async () => {

    try {

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const projectResponse = await API.get(
        "/projects",
        config
      );

      const taskResponse = await API.get(
        "/tasks",
        config
      );

      setProjects(projectResponse.data);

      setTasks(taskResponse.data);

    } catch (error) {

      toast.error("Failed to load dashboard");

    } finally {

      setLoading(false);
    }
  };

  const refreshProjects = async () => {
    fetchDashboardData();
  };

  const refreshTasks = async () => {
    fetchDashboardData();
  };

  if (loading) {
    return (
      <div className="text-xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div>

      <div className="flex items-center justify-between mb-8">

        <div>

          <h1 className="text-4xl font-bold">
            Dashboard
          </h1>

          <p className="text-gray-600 mt-2">
            Welcome back, {user?.name}
          </p>

        </div>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-5 py-2 rounded"
        >
          Logout
        </button>

      </div>

      {
        user?.role === "admin" && (
          <div className="flex gap-4 mb-8">

            <button
              onClick={() => setShowProjectModal(true)}
              className="bg-black text-white px-5 py-2 rounded"
            >
              Create Project
            </button>

            <button
              onClick={() => setShowTaskModal(true)}
              className="bg-blue-500 text-white px-5 py-2 rounded"
            >
              Create Task
            </button>

          </div>
        )
      }
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">

  <StatsCard
    title="Total Projects"
    value={projects.length}
  />

  <StatsCard
    title="Total Tasks"
    value={tasks.length}
  />

  <StatsCard
    title="Completed Tasks"
    value={completedTasks}
  />

  <StatsCard
    title="Pending Tasks"
    value={pendingTasks}
  />

</div>

<div className="mb-10">

  <TaskChart
    completedTasks={completedTasks}
    pendingTasks={pendingTasks}
  />

</div>

      {/* PROJECTS */}

      <div className="mb-10">

        <h2 className="text-2xl font-bold mb-5">
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

          {projects.map((project) => (

            <ProjectCard
              key={project._id}
              project={project}
            />

          ))}

        </div>

      </div>

      {/* TASKS */}

      <div className="flex flex-col md:flex-row gap-4 mb-6">

  <input
    type="text"
    placeholder="Search tasks..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="border p-3 rounded w-full md:w-1/2"
  />

  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
    className="border p-3 rounded w-full md:w-60"
  >

    <option value="all">
      All Status
    </option>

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

      <div>

        <h2 className="text-2xl font-bold mb-5">
          Tasks
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

          {filteredTasks.map((task) => (

            <TaskCard
             key={task._id}
              task={task}
               refreshTasks={refreshTasks}
            />

          ))}

        </div>

      </div>

      {
        showProjectModal && (
          <CreateProjectModal
            closeModal={() => setShowProjectModal(false)}
            refreshProjects={refreshProjects}
          />
        )
      }

      {
        showTaskModal && (
          <CreateTaskModal
            closeModal={() => setShowTaskModal(false)}
            refreshTasks={refreshTasks}
            projects={projects}
          />
        )
      }

    </div>
  );
}

export default Dashboard;