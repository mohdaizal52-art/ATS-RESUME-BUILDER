import mongoose from "mongoose";

const enquirySchema = mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    plan: { type: String, enum: ["Basic", "Professional", "Premium"], default: "Premium" },
    message: { type: String },
    status: { type: String, enum: ["Pending", "Accepted", "Rejected", "Completed"], default: "Pending" },
  },
  { timestamps: true }
);

const Enquiry = mongoose.model("Enquiry", enquirySchema);
export default Enquiry;
