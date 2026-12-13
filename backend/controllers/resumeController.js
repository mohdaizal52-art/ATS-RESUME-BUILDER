import Resume from "../models/Resume.js";
import asyncHandler from "express-async-handler";

export const createResume = asyncHandler(async (req, res) => {
  const resume = await Resume.create({ ...req.body, user: req.user._id });
  res.status(201).json(resume);
});

export const getResumes = asyncHandler(async (req, res) => {
  const resumes = await Resume.find({ user: req.user._id }).sort("-updatedAt");
  res.json(resumes);
});

export const getResumeById = asyncHandler(async (req, res) => {
  const resume = await Resume.findOne({
    _id: req.params.id,
    user: req.user._id
  });
  if (!resume) {
    res.status(404);
    throw new Error("Resume not found");
  }
  res.json(resume);
});

export const updateResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true }
  );
  if (!resume) {
    res.status(404);
    throw new Error("Resume not found");
  }
  res.json(resume);
});

export const deleteResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id
  });
  if (!resume) {
    res.status(404);
    throw new Error("Resume not found");
  }
  res.json({ message: "Resume deleted" });
});

export const duplicateResume = asyncHandler(async (req, res) => {
  const originalResume = await Resume.findOne({
    _id: req.params.id,
    user: req.user._id
  });

  if (!originalResume) {
    res.status(404);
    throw new Error("Resume not found");
  }

  // Create a new resume object based on the original, excluding _id, createdAt, updatedAt
  const resumeData = originalResume.toObject();
  delete resumeData._id;
  delete resumeData.createdAt;
  delete resumeData.updatedAt;

  resumeData.title = `${resumeData.title} (Copy)`;

  const newResume = await Resume.create(resumeData);
  res.status(201).json(newResume);
});
