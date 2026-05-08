function ProjectCard({ project }) {

  return (
    <div className="bg-white rounded-lg shadow p-5">

      <h2 className="text-xl font-bold mb-2">
        {project.title}
      </h2>

      <p className="text-gray-600 mb-4">
        {project.description}
      </p>

      <div className="text-sm text-gray-500">

        <p>
          Created By:
          {" "}
          {project.createdBy?.name}
        </p>

        <p className="mt-1">
          Members:
          {" "}
          {project.members?.length}
        </p>

      </div>

    </div>
  );
}

export default ProjectCard;