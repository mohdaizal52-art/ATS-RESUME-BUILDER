import Groq from "groq-sdk";
import dotenv from "dotenv";
import asyncHandler from "express-async-handler";
dotenv.config();

// Initialize AI Client
const groq = process.env.GROQ_API_KEY ? new Groq({ apiKey: process.env.GROQ_API_KEY }) : null;

/**
 * Unified AI Call logic (Groq only)
 */
const getAIResponse = async (prompt, isJson = false) => {
  if (!groq) {
    throw new Error("Groq API Key not found in .env");
  }

  console.log("Using Groq AI...");
  const completion = await groq.chat.completions.create({
    messages: [{ role: "user", content: prompt }],
    model: "llama-3.3-70b-versatile",
    response_format: isJson ? { type: "json_object" } : undefined,
  });
  return completion.choices[0].message.content;
};

// Helper to clean JSON responses from Gemini
const cleanJSONResponse = (text) => {
  return text.replace(/```json/g, "").replace(/```/g, "").trim();
};

// POST /api/resumes/ai/summary
export const generateSummary = asyncHandler(async (req, res) => {
  const { jobRole, skills, experience } = req.body;

  try {
    const prompt = `
You are an expert resume writer. Write a professional, ATS-friendly, concise resume summary.

Job Role: ${jobRole}
Skills: ${skills?.join(", ")}
Experience: ${experience}

Requirements:
- 3 to 5 lines
- Formal tone
- No emojis
- Return ONLY the summary text.
`;

    const response = await getAIResponse(prompt);
    res.json({ summary: response.trim() });
  } catch (error) {
    console.error("AI Summary Error:", error);
    res.status(500).json({ message: "Summary generation failed", error: error.message });
  }
});

// POST /api/resumes/ai/full
export const generateFullResume = asyncHandler(async (req, res) => {
  const { jobRole, skills, experience, projects } = req.body;

  try {
    const prompt = `
You are an expert resume writer. Generate a full, ATS-friendly resume body in JSON format.

Required JSON Structure:
{
  "summary": "3-5 lines of professional summary",
  "skills": ["skill1", "skill2", "skill3", "skill4", "skill5", "skill6"],
  "experience": [
    {
      "company": "Company Name",
      "role": "Job Title",
      "date": "Month Year - Present",
      "location": "City, State",
      "description": "3-4 bullet points of achievements (use newline \\n for bullet points)"
    }
  ],
  "projects": [
    {
      "name": "Project Name",
      "date": "Month Year",
      "description": "2-3 bullet points of technical details (use newline \\n for bullet points)"
    }
  ],
  "strengths": ["strength1", "strength2", "strength3"],
  "languages": ["Language 1 (Proficiency)", "Language 2"]
}

Context:
Job Role: ${jobRole}
Skills: ${skills?.join(", ")}
Experience: ${experience}
Projects: ${projects}

Requirements:
- Formal tone
- No emojis
- Return ONLY the valid JSON object.
`;

    const response = await getAIResponse(prompt, true);
    let responseText = cleanJSONResponse(response);
    
    const resumeJson = JSON.parse(responseText);
    res.json(resumeJson);
  } catch (error) {
    console.error("AI Full Generation Error:", error);
    res.status(500).json({ message: "Full generation failed", error: error.message });
  }
});

// POST /api/resumes/ai/ats-score
export const generateATSScore = asyncHandler(async (req, res) => {
  const { resumeData, jobDescription } = req.body;

  try {
    const prompt = `
You are an expert ATS (Applicant Tracking System) Analyzer.
Compare the following Resume with the provided Job Description.

Job Description:
${jobDescription}

Resume Data:
${JSON.stringify(resumeData)}

Provide the response strictly in JSON format with the following structure:
{
  "score": integer_value_0_to_100,
  "missingKeywords": ["keyword1", "keyword2"],
  "suggestions": ["suggestion1", "suggestion2"]
}
Return ONLY the JSON.
`;

    const response = await getAIResponse(prompt, true);
    let responseText = cleanJSONResponse(response);
    
    const atsResult = JSON.parse(responseText);
    res.json(atsResult);
  } catch (error) {
    console.error("AI ATS Error:", error);
    res.status(500).json({ message: "ATS Analysis failed", error: error.message });
  }
});

// POST /api/resumes/ai/cover-letter
export const generateCoverLetter = asyncHandler(async (req, res) => {
  const { resumeData, companyName, jobTitle } = req.body;

  try {
    const prompt = `
You are an expert career coach and cover letter writer.
Write a professional, compelling cover letter for the following job:
Company: ${companyName}
Job Title: ${jobTitle}

Base the cover letter on the applicant's resume data below.
Resume Data: ${JSON.stringify(resumeData)}

Requirements:
- 3 to 4 paragraphs
- Formal and confident tone
- Return ONLY the cover letter text.
`;

    const response = await getAIResponse(prompt);
    res.json({ coverLetter: response.trim() });
  } catch (error) {
    console.error("AI Cover Letter Error:", error);
    res.status(500).json({ message: "Cover Letter generation failed", error: error.message });
  }
});
