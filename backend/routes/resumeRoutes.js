import express from "express";
import {
  createResume,
  getResumes,
  getResumeById,
  updateResume,
  deleteResume,
  duplicateResume
} from "../controllers/resumeController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.route("/")
  .get(getResumes)
  .post(createResume);

router.route("/:id")
  .get(getResumeById)
  .put(updateResume)
  .delete(deleteResume);

router.post("/:id/duplicate", duplicateResume);

export default router;
