import express from "express";
import { generateSummary, generateFullResume, generateATSScore, generateCoverLetter } from "../controllers/aiController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/summary", generateSummary);
router.post("/full", generateFullResume);
router.post("/ats-score", generateATSScore);
router.post("/cover-letter", generateCoverLetter);

export default router;
