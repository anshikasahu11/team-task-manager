const Project = require("../models/Project");



const createProject = async (req, res) => {
  try {

    const { title, description, members } = req.body;

    const project = await Project.create({
      title,
      description,
      members,
      createdBy: req.user._id,
    });

    res.status(201).json({
      message: "Project created successfully",
      project,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



const getProjects = async (req, res) => {
  try {

    const projects = await Project.find()
      .populate("createdBy", "name email")
      .populate("members", "name email role");

    res.status(200).json(projects);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createProject,
  getProjects,
};