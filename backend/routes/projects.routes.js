import express from "express";
import protectRoute from "../middleware/protectRoute.js";
import {
  createProject,
  getUserProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from "../controllers/projects.controller.js";

const router = express.Router();


// Routes for project operations
router.post("/", protectRoute, createProject);
router.get("/:userId", protectRoute, getUserProjects);
router.get("/details/:id", protectRoute, getProjectById);
router.put("/:id", protectRoute, updateProject);
router.delete("/:id", protectRoute, deleteProject);

export default router;
