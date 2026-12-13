import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, default: "My Resume" },
    jobRole: { type: String, default: "" },
    personalInfo: {
      fullName: { type: String, default: "" },
      email: { type: String, default: "" },
      phone: { type: String, default: "" },
      location: { type: String, default: "" },
      website: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      github: { type: String, default: "" }
    },
    summary: { type: String, default: "" },
    skills: { type: [String], default: [] },
    languages: { type: [String], default: [] },
    certificates: { type: [String], default: [] },
    education: [
      {
        school: { type: String, default: "" },
        degree: { type: String, default: "" },
        date: { type: String, default: "" },
        location: { type: String, default: "" }
      }
    ],
    experience: [
      {
        company: { type: String, default: "" },
        role: { type: String, default: "" },
        date: { type: String, default: "" },
        location: { type: String, default: "" },
        description: { type: String, default: "" }
      }
    ],
    projects: [
      {
        name: { type: String, default: "" },
        date: { type: String, default: "" },
        link: { type: String, default: "" },
        description: { type: String, default: "" }
      }
    ],
    strengths: { type: [String], default: [] }
  },
  { timestamps: true }
);

const Resume = mongoose.model("Resume", resumeSchema);
export default Resume;
