import express from "express";
import { createEnquiry, getEnquiries, getMyEnquiries, updateEnquiryStatus } from "../controllers/enquiryController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createEnquiry);
router.get("/my", protect, getMyEnquiries);
router.get("/", protect, getEnquiries);
router.put("/:id/status", protect, updateEnquiryStatus);

export default router;
