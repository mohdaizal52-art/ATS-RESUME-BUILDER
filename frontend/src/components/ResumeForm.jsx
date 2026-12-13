import PropTypes from "prop-types";
import GradientButton from "./GradientButton";

const ResumeForm = ({
  data,
  setData,
  onGenerateSummary,
  onGenerateFull,
  loadingSummary,
  loadingFull
}) => {
  const handleChange = (section, field, value) => {
    setData((prev) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const handleArrayChange = (field, value) => {
    setData((prev) => ({ ...prev, [field]: value.split(",").map(s => s.trim()) }));
  };

  // Generic Array Handlers
  const addArrayItem = (field, template) => {
    setData((prev) => ({
      ...prev,
      [field]: [...(prev[field] || []), template]
    }));
  };

  const updateArrayItem = (field, index, subField, value) => {
    const newList = [...data[field]];
    newList[index][subField] = value;
    setData((prev) => ({ ...prev, [field]: newList }));
  };

  const deleteArrayItem = (field, index) => {
    setData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="glass-card p-5 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-700/50 pb-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-bold text-xl text-white">Resume Editor</h2>
          <input
            type="text"
            className="text-xs bg-slate-900/50 border border-slate-700/50 rounded px-2 py-1 text-slate-300 w-48 focus:border-emerald-500 outline-none"
            placeholder="Resume Title (e.g. Frontend Dev)"
            value={data.title || ""}
            onChange={(e) => setData((prev) => ({ ...prev, title: e.target.value }))}
          />
        </div>
        <div className="flex gap-2">
          <GradientButton onClick={onGenerateSummary} disabled={loadingSummary}>
            {loadingSummary ? "Generating..." : "AI Summary"}
          </GradientButton>
          <GradientButton onClick={onGenerateFull} disabled={loadingFull}>
            {loadingFull ? "Generating..." : "Generate Full Resume"}
          </GradientButton>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Personal Info */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-widest border-b border-emerald-500/20 pb-1">Personal Info</h3>
          <div className="grid grid-cols-1 gap-3">
            {[
              { id: "fullName", label: "Full Name" },
              { id: "email", label: "Email Address" },
              { id: "phone", label: "Phone Number" },
              { id: "location", label: "Location" },
              { id: "website", label: "Portfolio Website" },
              { id: "linkedin", label: "LinkedIn URL" },
              { id: "github", label: "GitHub Profile" }
            ].map((field) => (
              <div key={field.id} className="flex flex-col gap-1">
                <label className="text-[10px] font-medium text-slate-500 ml-1 uppercase">{field.label}</label>
                <input
                  type="text"
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:border-emerald-500/50 transition-all"
                  value={data.personalInfo[field.id] || ""}
                  onChange={(e) => handleChange("personalInfo", field.id, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Skills & Summary */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-widest border-b border-emerald-500/20 pb-1">Summary & Skills</h3>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-medium text-slate-500 ml-1 uppercase">Professional Summary</label>
            <textarea
              className="w-full h-24 bg-slate-950/50 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:border-emerald-500/50 transition-all"
              placeholder="A brief overview of your professional background..."
              value={data.summary || ""}
              onChange={(e) => setData((prev) => ({ ...prev, summary: e.target.value }))}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-medium text-slate-500 ml-1 uppercase">Technical Skills</label>
            <textarea
              className="w-full h-20 bg-slate-950/50 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:border-emerald-500/50 transition-all"
              placeholder="Skills (comma separated)"
              value={Array.isArray(data.skills) ? data.skills.join(", ") : ""}
              onChange={(e) => handleArrayChange("skills", e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-medium text-slate-500 ml-1 uppercase">Languages</label>
            <input
              type="text"
              className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:border-emerald-500/50 transition-all"
              placeholder="Languages (comma separated)"
              value={Array.isArray(data.languages) ? data.languages.join(", ") : ""}
              onChange={(e) => handleArrayChange("languages", e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-medium text-slate-500 ml-1 uppercase">Key Strengths</label>
            <input
              type="text"
              className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:border-emerald-500/50 transition-all"
              placeholder="Key Strengths (comma separated)"
              value={Array.isArray(data.strengths) ? data.strengths.join(", ") : ""}
              onChange={(e) => handleArrayChange("strengths", e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Experience */}
      <div className="space-y-4 pt-4 border-t border-slate-800">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-widest">Experience</h3>
          <button 
            onClick={() => addArrayItem("experience", { company: "", role: "", date: "", location: "", description: "" })} 
            className="text-[10px] font-bold uppercase tracking-wider bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 px-4 py-1.5 rounded-full hover:bg-emerald-600/30 transition-all"
          >
            + Add Experience
          </button>
        </div>
        <div className="space-y-4">
          {data.experience && data.experience.map((exp, index) => (
            <div key={index} className="bg-slate-950/30 p-4 rounded-2xl border border-slate-800 relative space-y-3">
              <button onClick={() => deleteArrayItem("experience", index)} className="absolute top-3 right-3 text-rose-500 hover:text-rose-400 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
              <div className="grid md:grid-cols-2 gap-3">
                <input type="text" placeholder="Company Name" className="bg-slate-950/50 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white" value={exp.company} onChange={(e) => updateArrayItem("experience", index, "company", e.target.value)} />
                <input type="text" placeholder="Job Title" className="bg-slate-950/50 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white" value={exp.role} onChange={(e) => updateArrayItem("experience", index, "role", e.target.value)} />
                <input type="text" placeholder="Date Range (e.g. Oct 2021 - Present)" className="bg-slate-950/50 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white" value={exp.date} onChange={(e) => updateArrayItem("experience", index, "date", e.target.value)} />
                <input type="text" placeholder="Location (e.g. San Francisco, CA)" className="bg-slate-950/50 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white" value={exp.location} onChange={(e) => updateArrayItem("experience", index, "location", e.target.value)} />
              </div>
              <textarea 
                placeholder="Description (one point per line)" 
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white h-24" 
                value={exp.description} 
                onChange={(e) => updateArrayItem("experience", index, "description", e.target.value)} 
              />
            </div>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div className="space-y-4 pt-4 border-t border-slate-800">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-widest">Projects</h3>
          <button 
            onClick={() => addArrayItem("projects", { name: "", date: "", link: "", description: "" })} 
            className="text-[10px] font-bold uppercase tracking-wider bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 px-4 py-1.5 rounded-full hover:bg-emerald-600/30 transition-all"
          >
            + Add Project
          </button>
        </div>
        <div className="space-y-4">
          {data.projects && data.projects.map((proj, index) => (
            <div key={index} className="bg-slate-950/30 p-4 rounded-2xl border border-slate-800 relative space-y-3">
              <button onClick={() => deleteArrayItem("projects", index)} className="absolute top-3 right-3 text-rose-500 hover:text-rose-400 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
              <div className="grid md:grid-cols-2 gap-3">
                <input type="text" placeholder="Project Name" className="bg-slate-950/50 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white" value={proj.name} onChange={(e) => updateArrayItem("projects", index, "name", e.target.value)} />
                <input type="text" placeholder="Date Range" className="bg-slate-950/50 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white" value={proj.date} onChange={(e) => updateArrayItem("projects", index, "date", e.target.value)} />
                <input type="text" placeholder="Link (Optional)" className="bg-slate-950/50 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white col-span-2" value={proj.link} onChange={(e) => updateArrayItem("projects", index, "link", e.target.value)} />
              </div>
              <textarea 
                placeholder="Description (one point per line)" 
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white h-24" 
                value={proj.description} 
                onChange={(e) => updateArrayItem("projects", index, "description", e.target.value)} 
              />
            </div>
          ))}
        </div>
      </div>

      {/* Education & Certificates */}
      <div className="grid md:grid-cols-2 gap-8 pt-4 border-t border-slate-800">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-widest">Education</h3>
            <button 
              onClick={() => addArrayItem("education", { school: "", degree: "", date: "", location: "" })} 
              className="text-[10px] font-bold uppercase tracking-wider bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 px-4 py-1.5 rounded-full hover:bg-emerald-600/30 transition-all"
            >
              + Add
            </button>
          </div>
          <div className="space-y-4">
            {data.education && data.education.map((edu, index) => (
              <div key={index} className="bg-slate-950/30 p-4 rounded-2xl border border-slate-800 relative space-y-2">
                <button onClick={() => deleteArrayItem("education", index)} className="absolute top-2 right-2 text-rose-500">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <input type="text" placeholder="School Name" className="w-full bg-slate-950/50 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white" value={edu.school} onChange={(e) => updateArrayItem("education", index, "school", e.target.value)} />
                <input type="text" placeholder="Degree" className="w-full bg-slate-950/50 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white" value={edu.degree} onChange={(e) => updateArrayItem("education", index, "degree", e.target.value)} />
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" placeholder="Date" className="bg-slate-950/50 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white" value={edu.date} onChange={(e) => updateArrayItem("education", index, "date", e.target.value)} />
                  <input type="text" placeholder="Location" className="bg-slate-950/50 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white" value={edu.location} onChange={(e) => updateArrayItem("education", index, "location", e.target.value)} />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-widest">Certificates</h3>
          <textarea
            className="w-full h-40 bg-slate-950/50 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:border-emerald-500/50 transition-all"
            placeholder="Certificates (comma separated)"
            value={Array.isArray(data.certificates) ? data.certificates.join(", ") : ""}
            onChange={(e) => handleArrayChange("certificates", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

ResumeForm.propTypes = {
  data: PropTypes.object.isRequired,
  setData: PropTypes.func.isRequired,
  onGenerateSummary: PropTypes.func.isRequired,
  onGenerateFull: PropTypes.func.isRequired,
  loadingSummary: PropTypes.bool,
  loadingFull: PropTypes.bool
};

export default ResumeForm;
