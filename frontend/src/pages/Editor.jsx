import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  createResume,
  getResume,
  updateResume,
  generateAISummary,
  generateAIFull
} from "../api/resumeApi";
import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";
import GradientButton from "../components/GradientButton";
import { useReactToPrint } from "react-to-print";
import PageShell from "../components/PageShell";
import PillTag from "../components/PillTag";

const Editor = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const resumeId = searchParams.get("id");
  const printRef = useRef(null);

  // 1. UPDATED STATE: Added missing fields for Languages, Certificates, and Education
  const [data, setData] = useState({
    title: "My Resume",
    jobRole: "",
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      website: "",
      linkedin: "",
      github: ""
    },
    summary: "",
    skills: [],
    languages: [],     // New field
    certificates: [],  // New field
    education: [],     // New field (Array for multiple entries)
    experience: [],    // Updated to structured array
    projects: [],      // Updated to structured array
    strengths: [],     // Added Strengths field
    experienceText: "",
    projectsText: ""
  });

  const [selectedTemplate, setSelectedTemplate] = useState("classic");

  const [loading, setLoading] = useState(!!resumeId);
  const [saving, setSaving] = useState(false);
  const [aiSummaryLoading, setAiSummaryLoading] = useState(false);
  const [aiFullLoading, setAiFullLoading] = useState(false);
  const [message, setMessage] = useState("");

  // ATS State in Editor
  const [jobDescription, setJobDescription] = useState("");
  const [atsResult, setAtsResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleAnalyzeATS = async () => {
    if (!jobDescription) return;
    try {
      setAnalyzing(true);
      const { data: result } = await analyzeATS({ resumeData: data, jobDescription });
      setAtsResult(result);
    } catch (err) {
      console.error(err);
      setMessage("ATS Analysis failed");
    } finally {
      setAnalyzing(false);
      setTimeout(() => setMessage(""), 2600);
    }
  };

  useEffect(() => {
    const load = async () => {
      if (!resumeId) return setLoading(false);
      try {
        const { data: res } = await getResume(resumeId);
        setData((prev) => ({
          ...prev,
          ...res,
          personalInfo: { ...prev.personalInfo, ...res.personalInfo },
          jobRole: res.jobRole || "",
          experienceText: res.experienceText || "",
          projectsText: res.projectsText || ""
        }));
      } catch (err) {
        console.error("Load Error:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [resumeId]);

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    try {
      if (resumeId) {
        await updateResume(resumeId, data);
      } else {
        const { data: created } = await createResume(data);
        navigate(`/editor?id=${created._id}`, { replace: true });
      }
      setMessage("Resume saved ✅");
    } catch (err) {
      console.error(err);
      setMessage("Failed to save resume");
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(""), 2600);
    }
  };

  const handleGenerateSummary = async () => {
    setAiSummaryLoading(true);
    setMessage("");
    try {
      const { data: res } = await generateAISummary({
        jobRole: data.jobRole || "Software Developer",
        skills: data.skills,
        experience: data.experienceText
      });
      setData((prev) => ({ ...prev, summary: res.summary }));
      setMessage("AI summary generated ✨");
    } catch (err) {
      console.error(err);
      setMessage("Failed to generate summary");
    } finally {
      setAiSummaryLoading(false);
      setTimeout(() => setMessage(""), 2600);
    }
  };

  // 2. UPDATED HANDLER: Fixed the mapping to update the correct fields
  const handleGenerateFull = async () => {
    setAiFullLoading(true);
    setMessage("");
    try {
      const { data: res } = await generateAIFull({
        jobRole: data.jobRole || "Software Developer",
        skills: data.skills,
        experience: data.experienceText,
        projects: data.projectsText
      });

      // Map response from AI back into our data structure
      setData((prev) => ({
        ...prev,
        summary: res.summary || prev.summary,
        skills: res.skills || prev.skills,
        experience: res.experience || prev.experience,
        projects: res.projects || prev.projects,
        strengths: res.strengths || prev.strengths
      }));

      setMessage("Full resume content generated ✨");
    } catch (err) {
      console.error("AI Generation Error:", err);
      // More specific error message for debugging
      setMessage(err.response?.status === 500 ? "Server Error (Check API Key/Credits)" : "Failed to generate full resume");
    } finally {
      setAiFullLoading(false);
      setTimeout(() => setMessage(""), 2600);
    }
  };

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: data.personalInfo.fullName || "resume"
  });

  if (loading) {
    return (
      <div className="min-h-screen page-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-400" />
      </div>
    );
  }

  return (
    <PageShell
      title="AI Resume Editor"
      subtitle="Fill in your details, then let AI generate a polished, ATS-friendly structure."
      actions={
        <>
          <GradientButton onClick={handleSave} disabled={saving}>
            {saving ? "Saving..." : "Save changes"}
          </GradientButton>
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl text-xs md:text-sm font-medium border border-slate-700/70 text-slate-100 hover:border-emerald-400 hover:text-emerald-300 hover:bg-slate-900/70 transition-all"
          >
            Download PDF
          </button>
        </>
      }
    >
      {message && (
        <div className="text-xs px-3 py-2 rounded-lg bg-slate-900/70 border border-slate-700/70 inline-flex items-center gap-2 shadow-xl mb-3">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-slate-200">{message}</span>
        </div>
      )}

      <div className="glass-card px-4 py-3 flex flex-wrap items-center gap-3 mb-5 border-cyan-500/20">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Target role</span>
          <input
            type="text"
            className="text-xs bg-slate-950/50 border border-slate-800 rounded-lg px-3 py-1.5 text-white focus:border-cyan-500/50 outline-none transition-all"
            placeholder="e.g. Full Stack Developer"
            value={data.jobRole}
            onChange={(e) => setData((prev) => ({ ...prev, jobRole: e.target.value }))}
          />
        </div>
        <PillTag color="sky">AI Optimized</PillTag>
      </div>

      <div className="grid lg:grid-cols-[1.15fr_1fr] gap-6 items-start">
        <ResumeForm
          data={data}
          setData={setData}
          onGenerateSummary={handleGenerateSummary}
          onGenerateFull={handleGenerateFull}
          loadingSummary={aiSummaryLoading}
          loadingFull={aiFullLoading}
        />

        <div className="glass-card p-4 lg:sticky lg:top-24 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-sm text-slate-50">Live preview</h2>
            <div className="flex gap-2">
               <PillTag color="emerald">ATS Optimized</PillTag>
               <PillTag color="slate">A4 Layout</PillTag>
            </div>
          </div>

          {/* ATS Analyzer in Editor */}
          <div className="p-3 bg-slate-900/50 border border-slate-800 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">ATS Score Checker</span>
               {atsResult && <span className="text-emerald-400 font-black text-sm">{atsResult.score}% Match</span>}
            </div>
            <textarea
              placeholder="Paste job description to check score..."
              className="w-full h-20 bg-slate-950/50 border border-slate-800 rounded-lg p-2 text-[10px] text-slate-300 focus:border-emerald-500/50 outline-none transition-all"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
            <button
              onClick={handleAnalyzeATS}
              disabled={analyzing || !jobDescription}
              className="w-full py-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg text-[10px] font-bold hover:bg-emerald-500/20 transition disabled:opacity-50"
            >
              {analyzing ? "Analyzing..." : "Check ATS Match"}
            </button>
            
            {atsResult && (
              <div className="space-y-1 mt-2">
                {atsResult.missingKeywords?.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {atsResult.missingKeywords.slice(0, 5).map((kw, i) => (
                      <span key={i} className="text-[8px] bg-rose-500/10 text-rose-400 border border-rose-500/20 px-1.5 py-0.5 rounded uppercase font-bold">{kw}</span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex p-1.5 bg-slate-900/80 border border-slate-800/50 rounded-2xl shadow-inner">
            {["classic", "modern", "minimalist"].map((t) => (
              <button
                key={t}
                onClick={() => setSelectedTemplate(t)}
                className={`flex-1 px-4 py-2 rounded-xl text-[10px] font-bold capitalize transition-all duration-300 ${
                  selectedTemplate === t 
                    ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/20 scale-[1.02]" 
                    : "text-slate-500 hover:text-slate-300 hover:bg-slate-800/40"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="border border-slate-800 rounded-xl bg-white overflow-hidden flex justify-center">
            {/* We wrap the preview in a scaled container for the live view */}
            <div className="origin-top scale-[0.45] md:scale-[0.6] lg:scale-[0.5] xl:scale-[0.7] h-[800px] w-full overflow-hidden">
              <ResumePreview ref={printRef} data={data} template={selectedTemplate} />
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
};

export default Editor;