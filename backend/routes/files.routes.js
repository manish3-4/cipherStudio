import express from "express";
import multer from "multer";
import protectRoute from "../middleware/protectRoute.js";
import {
  uploadFolder,
  getFileFromS3,
  updateFileOrFolder,
  deleteFileOrFolder,
} from "../controllers/files.controller.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Routes for file and folder operations
router.post("/", protectRoute, upload.array("files"), uploadFolder); 
router.get("/:id", protectRoute, getFileFromS3);
router.put("/:id", protectRoute, upload.single("file"), updateFileOrFolder);
router.delete("/:id", protectRoute, deleteFileOrFolder);

export default router;
