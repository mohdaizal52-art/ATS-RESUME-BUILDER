import PropTypes from "prop-types";
import { forwardRef } from "react";

const ResumePreview = forwardRef(({ data, template = "classic" }, ref) => {
  const safeData = data || {};
  
  const personalInfo = safeData.personalInfo || {};
  const summary = safeData.summary || "";
  
  // Ensure we have clean arrays with no empty strings
  const cleanArray = (arr) => (Array.isArray(arr) ? arr.filter(item => item && String(item).trim() !== "") : []);
  
  const skills = cleanArray(safeData.skills);
  const languages = cleanArray(safeData.languages);
  const education = safeData.education || [];
  const certificates = cleanArray(safeData.certificates);
  const experience = safeData.experience || [];
  const projects = safeData.projects || [];
  const strengths = cleanArray(safeData.strengths);

  const formatBullets = (text) => {
    if (!text) return null;
    return text.split("\n").map((line, i) => {
      const trimmed = line.trim();
      if (!trimmed) return null;
      const cleanLine = trimmed.replace(/^[•\-\*]\s*/, "");
      return <li key={i} className="mb-0.5">{cleanLine}</li>;
    });
  };

  // --- TEMPLATE: CLASSIC ---
  const renderClassic = () => (
    <div className="p-[15mm] text-black w-full" style={{ fontFamily: "'Times New Roman', Times, serif", fontSize: "10pt" }}>
      <header className="text-center mb-5">
        <h1 className="text-2xl font-bold uppercase tracking-tight mb-1">{personalInfo.fullName || "Your Name"}</h1>
        <div className="text-[9pt] flex flex-wrap justify-center gap-x-2">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span> | {personalInfo.phone}</span>}
          {personalInfo.location && <span> | {personalInfo.location}</span>}
        </div>
        <div className="text-[9pt] text-blue-700 underline flex justify-center gap-2 mt-0.5">
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
          {personalInfo.github && <span>{personalInfo.github}</span>}
          {personalInfo.website && <span>{personalInfo.website}</span>}
        </div>
      </header>

      <div className="space-y-4">
        {summary && (
          <section>
            <h2 className="font-bold uppercase border-b border-black mb-1 pb-0.5 tracking-wide">Professional Summary</h2>
            <p className="text-justify leading-snug">{summary}</p>
          </section>
        )}

        {experience && experience.length > 0 && (
          <section>
            <h2 className="font-bold uppercase border-b border-black mb-2 pb-0.5 tracking-wide">Experience</h2>
            <div className="space-y-3">
              {experience.map((exp, i) => (
                <div key={i}>
                  <div className="flex justify-between font-bold">
                    <span>{exp.company}</span>
                    <span>{exp.date}</span>
                  </div>
                  <div className="flex justify-between italic text-[9pt] mb-1">
                    <span>{exp.role}</span>
                    <span>{exp.location}</span>
                  </div>
                  <ul className="list-disc ml-5 space-y-0.5 text-[9.5pt]">
                    {formatBullets(exp.description)}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {projects && projects.length > 0 && (
          <section>
            <h2 className="font-bold uppercase border-b border-black mb-2 pb-0.5 tracking-wide">Projects</h2>
            <div className="space-y-3">
              {projects.map((proj, i) => (
                <div key={i}>
                  <div className="flex justify-between font-bold">
                    <span>{proj.name}</span>
                    <span>{proj.date}</span>
                  </div>
                  {proj.link && <p className="text-[8pt] text-blue-700 underline">{proj.link}</p>}
                  <ul className="list-disc ml-5 space-y-0.5 text-[9.5pt] mt-0.5">
                    {formatBullets(proj.description)}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {education && education.length > 0 && (
          <section>
            <h2 className="font-bold uppercase border-b border-black mb-2 pb-0.5 tracking-wide">Education</h2>
            <div className="space-y-2">
              {education.map((edu, i) => (
                <div key={i}>
                  <div className="flex justify-between font-bold">
                    <span>{edu.school}</span>
                    <span>{edu.date}</span>
                  </div>
                  <div className="flex justify-between italic text-[9.5pt]">
                    <span>{edu.degree}</span>
                    <span>{edu.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="font-bold uppercase border-b border-black mb-2 pb-0.5 tracking-wide">Skills & Expertise</h2>
          <div className="grid grid-cols-2 gap-4 text-[9.5pt] pt-1">
            {skills.length > 0 && (
              <div>
                <p className="font-bold mb-1 underline">Technical Skills</p>
                <ul className="list-disc ml-4 space-y-0.5">
                  {skills.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            )}
            {strengths.length > 0 && (
              <div>
                <p className="font-bold mb-1 underline">Key Strengths</p>
                <ul className="list-disc ml-4 space-y-0.5">
                  {strengths.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            )}
            {languages.length > 0 && (
              <div>
                <p className="font-bold mb-1 underline">Languages</p>
                <ul className="list-disc ml-4 space-y-0.5">
                  {languages.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            )}
            {certificates.length > 0 && (
              <div>
                <p className="font-bold mb-1 underline">Certifications</p>
                <ul className="list-disc ml-4 space-y-0.5">
                  {certificates.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );

  // --- TEMPLATE: MODERN ---
  const renderModern = () => (
    <div className="flex min-h-[297mm] text-slate-800 w-full" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Sidebar */}
      <aside className="w-[70mm] bg-slate-100 p-[10mm] space-y-6">
        <div className="space-y-2">
          <h2 className="font-bold text-fuchsia-600 uppercase tracking-widest text-[9pt]">Contact</h2>
          <div className="text-[8.5pt] space-y-1.5 break-words">
            {personalInfo.email && <p className="font-semibold">{personalInfo.email}</p>}
            {personalInfo.phone && <p>{personalInfo.phone}</p>}
            {personalInfo.location && <p>{personalInfo.location}</p>}
            {personalInfo.linkedin && <p className="text-fuchsia-600 underline text-[7.5pt]">{personalInfo.linkedin}</p>}
            {personalInfo.website && <p className="text-fuchsia-600 underline text-[7.5pt]">{personalInfo.website}</p>}
          </div>
        </div>

        {skills.length > 0 && (
          <div className="space-y-2">
            <h2 className="font-bold text-fuchsia-600 uppercase tracking-widest text-[9pt]">Technical Skills</h2>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((s, i) => (
                <span key={i} className="bg-white px-2 py-0.5 rounded text-[8pt] border border-slate-200">{s}</span>
              ))}
            </div>
          </div>
        )}

        {strengths.length > 0 && (
          <div className="space-y-2">
            <h2 className="font-bold text-fuchsia-600 uppercase tracking-widest text-[9pt]">Strengths</h2>
            <div className="text-[8.5pt] text-slate-600 space-y-1.5">
              {strengths.map((st, i) => <p key={i} className="flex gap-2 items-start"><span className="text-fuchsia-500">•</span> <span>{st}</span></p>)}
            </div>
          </div>
        )}

        {languages.length > 0 && (
          <div className="space-y-2">
            <h2 className="font-bold text-fuchsia-600 uppercase tracking-widest text-[9pt]">Languages</h2>
            <div className="text-[8.5pt] text-slate-600 space-y-1">
              {languages.map((l, i) => <p key={i} className="flex gap-2 items-start"><span className="text-fuchsia-500">•</span> <span>{l}</span></p>)}
            </div>
          </div>
        )}

        {certificates.length > 0 && (
          <div className="space-y-2">
            <h2 className="font-bold text-fuchsia-600 uppercase tracking-widest text-[9pt]">Certifications</h2>
            <div className="text-[8.5pt] text-slate-600 space-y-1">
              {certificates.map((c, i) => <p key={i} className="flex gap-2 items-start"><span className="text-fuchsia-500">•</span> <span>{c}</span></p>)}
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-[12mm] bg-white">
        <header className="mb-8">
          <h1 className="text-3xl font-black text-slate-900 leading-tight uppercase">{personalInfo.fullName || "Your Name"}</h1>
          <p className="text-fuchsia-600 font-bold uppercase tracking-[0.2em] text-[10pt] mt-1">{experience[0]?.role || "Professional"}</p>
        </header>

        <div className="space-y-8">
          <section>
            <h3 className="text-[11pt] font-black border-l-4 border-fuchsia-500 pl-3 mb-3 uppercase">Profile</h3>
            <p className="text-[9.5pt] leading-relaxed text-slate-600">{summary}</p>
          </section>

          {experience && experience.length > 0 && (
            <section>
              <h3 className="text-[11pt] font-black border-l-4 border-fuchsia-500 pl-3 mb-4 uppercase">Experience</h3>
              <div className="space-y-5">
                {experience.map((exp, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-bold text-slate-900 text-[10.5pt]">{exp.role}</h4>
                      <span className="text-[8.5pt] font-bold text-slate-400">{exp.date}</span>
                    </div>
                    <p className="text-fuchsia-600 text-[9pt] font-semibold mb-2">{exp.company}</p>
                    <ul className="list-disc ml-4 space-y-1 text-[9pt] text-slate-600">
                      {formatBullets(exp.description)}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects && projects.length > 0 && (
            <section>
              <h3 className="text-[11pt] font-black border-l-4 border-fuchsia-500 pl-3 mb-4 uppercase">Projects</h3>
              <div className="space-y-5">
                {projects.map((proj, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-bold text-slate-900 text-[10.5pt]">{proj.name}</h4>
                      <span className="text-[8.5pt] font-bold text-slate-400">{proj.date}</span>
                    </div>
                    <ul className="list-disc ml-4 mt-2 space-y-1 text-[9pt] text-slate-600">
                      {formatBullets(proj.description)}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {education && education.length > 0 && (
            <section>
              <h3 className="text-[11pt] font-black border-l-4 border-fuchsia-500 pl-3 mb-4 uppercase">Education</h3>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-bold text-slate-900 text-[10pt]">{edu.degree}</h4>
                      <span className="text-[8.5pt] font-bold text-slate-400">{edu.date}</span>
                    </div>
                    <p className="text-slate-500 text-[9pt]">{edu.school}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );

  // --- TEMPLATE: MINIMALIST ---
  const renderMinimalist = () => (
    <div className="p-[20mm] text-slate-900 w-full" style={{ fontFamily: "'Outfit', sans-serif" }}>
      <header className="mb-10">
        <h1 className="text-4xl font-light tracking-tighter mb-2">{personalInfo.fullName || "Your Name"}</h1>
        <div className="text-[9pt] text-slate-500 flex flex-wrap gap-4">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.website && <span>{personalInfo.website}</span>}
        </div>
      </header>

      <div className="space-y-10">
        <section className="grid grid-cols-4 gap-4">
          <h2 className="text-[9pt] font-bold uppercase text-slate-400">About</h2>
          <p className="col-span-3 text-[10.5pt] leading-relaxed text-slate-700">{summary}</p>
        </section>

        {experience && experience.length > 0 && (
          <section className="grid grid-cols-4 gap-4">
            <h2 className="text-[9pt] font-bold uppercase text-slate-400">Work</h2>
            <div className="col-span-3 space-y-8">
              {experience.map((exp, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-1">
                    <h3 className="font-bold text-[11pt]">{exp.company}</h3>
                    <span className="text-[9pt] text-slate-400">{exp.date}</span>
                  </div>
                  <p className="text-slate-500 text-[10pt] mb-3">{exp.role}</p>
                  <ul className="space-y-2 text-[9.5pt] text-slate-600 list-inside list-none border-l border-slate-100 pl-4">
                    {formatBullets(exp.description)}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {projects && projects.length > 0 && (
          <section className="grid grid-cols-4 gap-4">
            <h2 className="text-[9pt] font-bold uppercase text-slate-400">Projects</h2>
            <div className="col-span-3 space-y-6">
              {projects.map((proj, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-1">
                    <h3 className="font-bold text-[10.5pt]">{proj.name}</h3>
                    <span className="text-[9pt] text-slate-400">{proj.date}</span>
                  </div>
                  <ul className="space-y-1 text-[9.5pt] text-slate-600 list-inside list-none border-l border-slate-100 pl-4">
                    {formatBullets(proj.description)}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="grid grid-cols-4 gap-4">
          <h2 className="text-[9pt] font-bold uppercase text-slate-400">Skills</h2>
          <div className="col-span-3 grid grid-cols-2 gap-y-6 gap-x-12 text-[10pt] text-slate-700 leading-loose">
            {skills.length > 0 && (
              <div>
                <p className="font-bold uppercase text-[8pt] text-slate-400 mb-2 underline decoration-slate-200 underline-offset-4">Technical Skills</p>
                <ul className="space-y-1">
                  {skills.map((s, i) => <li key={i} className="flex gap-2 items-start"><span className="text-slate-300">•</span> <span>{s}</span></li>)}
                </ul>
              </div>
            )}
            {strengths.length > 0 && (
              <div>
                <p className="font-bold uppercase text-[8pt] text-slate-400 mb-2 underline decoration-slate-200 underline-offset-4">Key Strengths</p>
                <ul className="space-y-1">
                  {strengths.map((s, i) => <li key={i} className="flex gap-2 items-start"><span className="text-slate-300">•</span> <span>{s}</span></li>)}
                </ul>
              </div>
            )}
            {languages.length > 0 && (
              <div>
                <p className="font-bold uppercase text-[8pt] text-slate-400 mb-2 underline decoration-slate-200 underline-offset-4">Languages</p>
                <ul className="space-y-1">
                  {languages.map((s, i) => <li key={i} className="flex gap-2 items-start"><span className="text-slate-300">•</span> <span>{s}</span></li>)}
                </ul>
              </div>
            )}
            {certificates.length > 0 && (
              <div>
                <p className="font-bold uppercase text-[8pt] text-slate-400 mb-2 underline decoration-slate-200 underline-offset-4">Certifications</p>
                <ul className="space-y-1">
                  {certificates.map((s, i) => <li key={i} className="flex gap-2 items-start"><span className="text-slate-300">•</span> <span>{s}</span></li>)}
                </ul>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );

  return (
    <div
      ref={ref}
      className="bg-white shadow-2xl print:shadow-none overflow-hidden"
      style={{ width: "210mm", minHeight: "297mm" }}
    >
      {template === "modern" && renderModern()}
      {template === "minimalist" && renderMinimalist()}
      {template === "classic" && renderClassic()}
    </div>
  );
});

ResumePreview.displayName = "ResumePreview";

ResumePreview.propTypes = {
  data: PropTypes.object.isRequired,
  template: PropTypes.string
};

export default ResumePreview;
