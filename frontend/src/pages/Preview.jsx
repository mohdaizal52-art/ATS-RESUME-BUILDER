import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { getResume, analyzeATS, generateCoverLetter } from "../api/resumeApi";
import ResumePreview from "../components/ResumePreview";
import { useReactToPrint } from "react-to-print";

const Preview = () => {
  const { id } = useParams();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const printRef = useRef(null);

  const [selectedTemplate, setSelectedTemplate] = useState("classic");

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: resume?.personalInfo?.fullName || "resume"
  });

  // ATS State
  const [jobDescription, setJobDescription] = useState("");
  const [atsResult, setAtsResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  // Cover Letter State
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [generatingCL, setGeneratingCL] = useState(false);

  const handleAnalyzeATS = async () => {
    if (!jobDescription) return;
    try {
      setAnalyzing(true);
      const { data } = await analyzeATS({ resumeData: resume, jobDescription });
      setAtsResult(data);
    } catch (err) {
      alert("ATS Analysis failed");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleGenerateCL = async () => {
    if (!companyName || !jobTitle) return;
    try {
      setGeneratingCL(true);
      const { data } = await generateCoverLetter({ resumeData: resume, companyName, jobTitle });
      setCoverLetter(data.coverLetter);
    } catch (err) {
      alert("Cover Letter generation failed");
    } finally {
      setGeneratingCL(false);
    }
  };

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await getResume(id);
        setResume(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

   if (loading) {
    return (
      <div className="min-h-screen page-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-400"></div>
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="min-h-screen page-bg flex items-center justify-center">
        <p className="text-slate-300 text-sm">Resume not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen page-bg">
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-4">
        {/* ...rest of preview content... */}

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-xl font-semibold text-white">Resume Preview</h1>
            <p className="text-xs text-slate-400">Choose a style that matches your personality.</p>
          </div>
          
          <div className="flex items-center p-1.5 bg-slate-900/80 border border-slate-700/50 rounded-2xl shadow-inner">
            {["classic", "modern", "minimalist"].map((t) => (
              <button
                key={t}
                onClick={() => setSelectedTemplate(t)}
                className={`px-6 py-2 rounded-xl text-xs font-bold capitalize transition-all duration-300 ${
                  selectedTemplate === t 
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/20 scale-[1.02]" 
                    : "text-slate-500 hover:text-slate-300 hover:bg-slate-800/40"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <button
            onClick={handlePrint}
            className="px-6 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white shadow-lg shadow-fuchsia-500/20 hover:scale-105 transition"
          >
            Download PDF
          </button>
        </div>

        {/* AI Tools Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* ATS Analyzer */}
          <div className="glass-card p-4 space-y-3">
            <h2 className="font-bold text-emerald-400">ATS Match Analyzer</h2>
            <textarea
              placeholder="Paste Job Description here..."
              className="w-full h-24 bg-slate-900 border border-slate-700 rounded p-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
            <button
              onClick={handleAnalyzeATS}
              disabled={analyzing || !jobDescription}
              className="w-full py-2 bg-emerald-500/20 text-emerald-400 rounded text-sm font-bold hover:bg-emerald-500/30 disabled:opacity-50 transition"
            >
              {analyzing ? "Analyzing..." : "Analyze Match"}
            </button>
            {atsResult && (
              <div className="mt-4 p-3 bg-slate-900/50 rounded border border-emerald-500/30">
                <p className="text-2xl font-black text-emerald-400 mb-2">Score: {atsResult.score}%</p>
                {atsResult.missingKeywords?.length > 0 && (
                  <div className="mb-2">
                    <p className="text-xs text-slate-400">Missing Keywords:</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {atsResult.missingKeywords.map((kw, i) => (
                        <span key={i} className="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-1 rounded">{kw}</span>
                      ))}
                    </div>
                  </div>
                )}
                {atsResult.suggestions?.length > 0 && (
                  <div>
                    <p className="text-xs text-slate-400">Suggestions:</p>
                    <ul className="list-disc list-inside text-xs text-slate-300 mt-1">
                      {atsResult.suggestions.map((sug, i) => <li key={i}>{sug}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Cover Letter Generator */}
          <div className="glass-card p-4 space-y-3">
            <h2 className="font-bold text-cyan-400">Cover Letter Generator</h2>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Company Name"
                className="w-1/2 bg-slate-900 border border-slate-700 rounded p-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Job Title"
                className="w-1/2 bg-slate-900 border border-slate-700 rounded p-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
              />
            </div>
            <button
              onClick={handleGenerateCL}
              disabled={generatingCL || !companyName || !jobTitle}
              className="w-full py-2 bg-cyan-500/20 text-cyan-400 rounded text-sm font-bold hover:bg-cyan-500/30 disabled:opacity-50 transition"
            >
              {generatingCL ? "Generating..." : "Generate Cover Letter"}
            </button>
            {coverLetter && (
              <div className="mt-4">
                <textarea
                  readOnly
                  className="w-full h-40 bg-slate-900 border border-cyan-500/30 rounded p-3 text-xs text-slate-300"
                  value={coverLetter}
                />
              </div>
            )}
          </div>
        </div>

        <div className="glass-card p-4 overflow-x-auto flex justify-center">
          <ResumePreview ref={printRef} data={resume} template={selectedTemplate} />
        </div>
      </div>
    </div>
  );
};

export default Preview;
