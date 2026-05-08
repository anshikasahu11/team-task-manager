import { Link } from "react-router-dom";

function Sidebar() {

  return (
    <div className="w-64 min-h-screen bg-black text-white p-6">

      <h1 className="text-2xl font-bold mb-10">
        Team Manager
      </h1>

      <div className="flex flex-col gap-4">

        <Link
          to="/"
          className="hover:text-gray-300"
        >
          Dashboard
        </Link>

      </div>

    </div>
  );
}

export default Sidebar;