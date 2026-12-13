import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { getResumes, deleteResume, duplicateResume } from "../api/resumeApi";
import GradientButton from "../components/GradientButton";
import LoadingSpinner from "../components/LoadingSpinner";
import PageShell from "../components/PageShell";
import PillTag from "../components/PillTag";

import PremiumPricing from "../components/PremiumPricing";

const Dashboard = () => {
  const navigate = useNavigate();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("resumes");

  const load = async () => {
    try {
      const { data } = await getResumes();
      setResumes(data);
    } catch (err) {
      console.error("Failed to fetch resumes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this resume?")) return;
    try {
      await deleteResume(id);
      setResumes((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      alert("Delete failed. Please try again.");
    }
  };

  const handleDuplicate = async (id) => {
    try {
      setLoading(true);
      await duplicateResume(id);
      await load();
    } catch (err) {
      alert("Duplicate failed.");
    } finally {
      setLoading(false);
    }
  };

  // Filtered Logic
  const filteredResumes = useMemo(() => {
    return resumes.filter((r) => {
      const q = search.toLowerCase();
      const title = (r.title || r.personalInfo?.fullName || "").toLowerCase();
      const skills = (r.skills || []).join(" ").toLowerCase();
      return title.includes(q) || skills.includes(q);
    });
  }, [resumes, search]);

  if (loading) return <LoadingSpinner />;

  return (
    <PageShell
      title="Your Workspace"
      subtitle="Organize, refine, and export AI-generated resumes with style."
      actions={
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search resumes..."
            className="hidden md:block text-sm bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-2 text-slate-100 focus:ring-2 focus:ring-fuchsia-500/50 outline-none transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <GradientButton onClick={() => navigate("/editor")}>
            + New Resume
          </GradientButton>
        </div>
      }
    >
      {/* Visual Accent */}
      <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-fuchsia-500 to-transparent opacity-50 mb-8" />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <StatCard label="Total Resumes" value={resumes.length} icon="📄" color="from-fuchsia-500 to-purple-600" />
        <StatCard label="AI Credits" value="Unlimited" icon="✨" color="from-emerald-400 to-teal-500" />
        <StatCard label="PDF Exports" value="Premium" icon="📥" color="from-blue-500 to-indigo-600" />
      </div>

      {/* Tab Switcher */}
      <div className="flex gap-4 mb-8 border-b border-slate-800 pb-px">
        <button 
          onClick={() => setActiveTab("resumes")}
          className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider transition-all border-b-2 ${
            activeTab === "resumes" ? "border-fuchsia-500 text-white" : "border-transparent text-slate-500 hover:text-slate-300"
          }`}
        >
          My Resumes
        </button>
        <button 
          onClick={() => setActiveTab("premium")}
          className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider transition-all border-b-2 ${
            activeTab === "premium" ? "border-emerald-500 text-white" : "border-transparent text-slate-500 hover:text-slate-300"
          }`}
        >
          Premium Services ✨
        </button>
      </div>

      {activeTab === "resumes" ? (
        <>
          {resumes.length === 0 ? (
            <EmptyState onAdd={() => navigate("/editor")} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResumes.map((resume) => (
                <ResumeCard 
                  key={resume._id} 
                  resume={resume} 
                  onDelete={handleDelete} 
                  onDuplicate={handleDuplicate}
                  onEdit={() => navigate(`/editor?id=${resume._id}`)}
                  onPreview={() => navigate(`/preview/${resume._id}`)}
                />
              ))}
            </div>
          )}
        </>
      ) : (
        <PremiumPricing />
      )}
    </PageShell>
  );
};

// --- Sub-components for better organization ---

const StatCard = ({ label, value, icon, color }) => (
  <div className="glass-card p-5">
    <div className="flex items-center gap-4">
      <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-xl shadow-lg`}>
        {icon}
      </div>
      <div>
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{label}</p>
        <p className="text-xl font-bold text-white">{value}</p>
      </div>
    </div>
  </div>
);

const ResumeCard = ({ resume, onDelete, onEdit, onPreview, onDuplicate }) => (
  <div className="glass-card p-5 group">
    <div className="flex justify-between items-start mb-4">
      <h3 className="font-bold text-slate-100 truncate pr-2">
        {resume.title || resume.personalInfo?.fullName || "Untitled Resume"}
      </h3>
      <span className="text-[10px] text-slate-500 font-medium whitespace-nowrap">
        {new Date(resume.updatedAt).toLocaleDateString()}
      </span>
    </div>
    <p className="text-xs text-slate-400 line-clamp-2 mb-6 h-8 leading-relaxed">
      {resume.summary || "Start building your professional summary with AI..."}
    </p>
    <div className="flex gap-2 mt-auto">
      <button 
        onClick={onPreview} 
        className="flex-1 text-[10px] font-bold uppercase tracking-wider py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 transition"
      >
        Preview
      </button>
      <button 
        onClick={onEdit} 
        className="flex-1 text-[10px] font-bold uppercase tracking-wider py-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 transition"
      >
        Edit
      </button>
      <button 
        onClick={() => onDuplicate(resume._id)} 
        className="px-3 py-2 rounded-lg text-emerald-500 hover:bg-emerald-500/10 transition"
        title="Duplicate Resume"
      >
        📄
      </button>
      <button 
        onClick={() => onDelete(resume._id)} 
        className="px-3 py-2 rounded-lg text-rose-500 hover:bg-rose-500/10 transition"
        title="Delete Resume"
      >
        🗑
      </button>
    </div>
  </div>
);

const EmptyState = ({ onAdd }) => (
  <div className="text-center py-20 bg-slate-900/20 border-2 border-dashed border-slate-800 rounded-3xl">
    <p className="text-slate-400 mb-4">You haven't created any resumes yet.</p>
    <GradientButton onClick={onAdd}>Create Your First Resume</GradientButton>
  </div>
);

export default Dashboard;