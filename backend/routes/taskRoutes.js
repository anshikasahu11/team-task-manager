const express = require("express");

const {
  createTask,
  getTasks,
  updateTaskStatus,
} = require("../controllers/taskController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();



router.post(
  "/",
  protect,
  adminOnly,
  createTask
);



router.get(
  "/",
  protect,
  getTasks
);



router.put(
  "/:id",
  protect,
  updateTaskStatus
);

module.exports = router;