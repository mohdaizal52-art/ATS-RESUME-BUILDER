import Enquiry from "../models/enquiry.js";
import asyncHandler from "express-async-handler";

// POST /api/enquiries
export const createEnquiry = asyncHandler(async (req, res) => {
  const { name, email, plan, message } = req.body;

  if (!name || !email) {
    res.status(400);
    throw new Error("Please provide name and email");
  }

  const enquiry = await Enquiry.create({
    user: req.user._id,
    name,
    email,
    plan,
    message
  });

  if (enquiry) {
    res.status(201).json(enquiry);
  } else {
    res.status(400);
    throw new Error("Invalid enquiry data");
  }
});

// GET /api/enquiries/my
export const getMyEnquiries = asyncHandler(async (req, res) => {
  const enquiries = await Enquiry.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(enquiries);
});

// PUT /api/enquiries/:id/status (Admin only)
export const updateEnquiryStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const enquiry = await Enquiry.findById(req.params.id);

  if (enquiry) {
    enquiry.status = status;
    const updatedEnquiry = await enquiry.save();
    res.json(updatedEnquiry);
  } else {
    res.status(404);
    throw new Error("Enquiry not found");
  }
});

// GET /api/enquiries
export const getEnquiries = asyncHandler(async (req, res) => {
  const enquiries = await Enquiry.find({}).populate("user", "name email").sort({ createdAt: -1 });
  res.json(enquiries);
});
