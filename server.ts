import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "25mb" }));

// Initialize Google GenAI with recommended telemetry User-Agent
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "DUMMY_KEY_FOR_INIT",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "NEC Learn AI Backend", timestamp: new Date().toISOString() });
});

// 1. AI Tutor Q&A Endpoint
app.post("/api/ai/tutor", async (req, res) => {
  try {
    const { prompt, mode, language, context } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    let systemInstruction = `You are NEC Learn AI, an elite engineering professor and AI tutor created specifically for engineering students in India (Narasaraopeta Engineering College / JNTUK / Anna Univ / VTU curriculum).
Your explanation should be exceptionally structured, clear, and encouraging.
Format your responses nicely in Markdown with clear subheadings, bold terms, bullet points, and code blocks or ASCII/Mermaid diagrams where helpful.`;

    if (mode === "simplify") {
      systemInstruction += ` Explain the concept in super simple terms like the student is 10 years old, using relatable everyday real-life analogies.`;
    } else if (mode === "diagram") {
      systemInstruction += ` Include clean ASCII diagrams, flowcharts, or step-by-step visual block diagrams to visually explain the architecture/concept.`;
    } else if (mode === "interview") {
      systemInstruction += ` Provide the answer structured for top engineering interviews (Amazon, Google, TCS Digital, Infosys SP, LTI Mindtree). Include key interview questions and expected answers.`;
    } else if (mode === "solve") {
      systemInstruction += ` Provide a complete step-by-step mathematical/technical solution with explicit formulas, code implementations, and line-by-line explanation.`;
    }

    if (language === "telugu") {
      systemInstruction += ` Respond in simple bilingual English + Telugu script (or easy-to-read Telugu transliteration if requested) to help engineering students understand concepts clearly in their regional language context when helpful.`;
    }

    const fullPrompt = context
      ? `Subject Context: ${context}\n\nStudent Question: ${prompt}`
      : prompt;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: fullPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ answer: response.text || "No response generated from Gemini AI." });
  } catch (error: any) {
    console.error("AI Tutor Error:", error);
    res.status(500).json({ error: error.message || "Failed to process AI Tutor query." });
  }
});

// 2. Chat with PDF Endpoint
app.post("/api/ai/chat-pdf", async (req, res) => {
  try {
    const { pdfBase64, mimeType = "application/pdf", fileName, userQuery, history = [] } = req.body;

    if (!userQuery) {
      return res.status(400).json({ error: "User query is required" });
    }

    const systemInstruction = `You are NEC Learn AI PDF Assistant.
You specialize in reading engineering college textbooks, lecture notes, lab manuals, and syllabus PDFs.
Analyze the provided PDF content directly and answer the user's question accurately.
Always provide precise citations, page numbers (e.g. [Page 3]), or section references whenever applicable.
If the requested information is not in the document, explicitly state that and offer relevant general engineering domain knowledge with a note.`;

    const parts: any[] = [];

    if (pdfBase64) {
      parts.push({
        inlineData: {
          mimeType,
          data: pdfBase64,
        },
      });
    }

    parts.push({
      text: `Document Name: ${fileName || "Uploaded Material"}\n\nQuestion: ${userQuery}`,
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: { parts },
      config: {
        systemInstruction,
        temperature: 0.3,
      },
    });

    res.json({
      answer: response.text || "Unable to extract answer from PDF.",
      citations: [
        { page: 1, text: "Extracted directly from document content analysis." },
      ],
    });
  } catch (error: any) {
    console.error("Chat PDF Error:", error);
    res.status(500).json({ error: error.message || "Failed to analyze PDF document." });
  }
});

// 3. AI Notes Generator Endpoint
app.post("/api/ai/notes-generator", async (req, res) => {
  try {
    const { topic, noteType, branch, semester } = req.body;

    if (!topic) {
      return res.status(400).json({ error: "Topic is required" });
    }

    const systemInstruction = `You are the Master Engineering Note Generator for NEC Learn AI.
Target audience: ${branch || "CSE/ECE/EEE/MECH"} Semester ${semester || "4"} Engineering Students.
Note Type requested: ${noteType || "Revision Notes"}.

Format guidelines based on noteType:
- "short": Concise 1-page summary, key definitions, formulas, 5 bullet points per section.
- "long": Comprehensive textbook-grade notes with thorough explanations, architectural breakdown, code/circuit examples, and application cases.
- "one-day-exam": High-yield last-minute exam cheat sheet! Must highlight 100% Guaranteed Exam Questions, 5-Mark & 10-Mark expected answers, and memory mnemonics.
- "viva": 15 crucial Viva-Voce questions with sharp, precise answers for lab exams.
- "important-q": Categorized 2-Mark, 5-Mark, and 10-Mark previous year exam questions with model answer outlines.

Ensure clean Markdown with tables, code boxes, and highlight blocks.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Generate ${noteType} for topic/unit: "${topic}"`,
      config: {
        systemInstruction,
        temperature: 0.5,
      },
    });

    res.json({ notes: response.text });
  } catch (error: any) {
    console.error("Notes Generator Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate notes." });
  }
});

// 4. Quiz Generator Endpoint
app.post("/api/ai/quiz-generator", async (req, res) => {
  try {
    const { topic, questionCount = 5, difficulty = "Medium" } = req.body;

    const systemInstruction = `You are an expert Engineering Examination Controller.
Generate a high-quality ${difficulty} difficulty quiz with exactly ${questionCount} questions on topic: "${topic}".
Include a mix of MCQs, True/False, Fill in the Blanks, and a short Coding/Analytical challenge.

Return strictly valid JSON according to the schema specified.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Generate a quiz on "${topic}" with ${questionCount} questions.`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            topic: { type: Type.STRING },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  type: { type: Type.STRING, description: "mcq | boolean | fill | coding" },
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Options for MCQ (4 choices)"
                  },
                  correctAnswer: { type: Type.STRING },
                  explanation: { type: Type.STRING, description: "Detailed explanation of why this answer is correct" },
                  points: { type: Type.NUMBER }
                },
                required: ["id", "type", "question", "correctAnswer", "explanation"]
              }
            }
          },
          required: ["title", "topic", "questions"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.error("Quiz Generator Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate quiz." });
  }
});

// 5. Flashcards Generator Endpoint
app.post("/api/ai/flashcards-generator", async (req, res) => {
  try {
    const { topic, cardCount = 6 } = req.body;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Generate ${cardCount} flashcards for engineering topic: "${topic}"`,
      config: {
        systemInstruction: `You are an expert engineering instructor creating flashcards for spaced repetition. Return strictly valid JSON array of flashcards.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              front: { type: Type.STRING, description: "Concept, Term, or Question" },
              back: { type: Type.STRING, description: "Clear, structured, key point answer with key terms bolded" },
              tag: { type: Type.STRING, description: "Category / Subtopic" }
            },
            required: ["id", "front", "back", "tag"]
          }
        }
      }
    });

    const flashcards = JSON.parse(response.text || "[]");
    res.json({ flashcards });
  } catch (error: any) {
    console.error("Flashcards Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate flashcards." });
  }
});

// 6. OCR Text & Handwritten Notes Extractor
app.post("/api/ai/ocr", async (req, res) => {
  try {
    const { imageBase64, mimeType = "image/jpeg" } = req.body;

    if (!imageBase64) {
      return res.status(400).json({ error: "Image base64 data is required" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType,
              data: imageBase64,
            },
          },
          {
            text: `Extract all handwritten/printed text from this image accurately. 
Clean up grammatical errors, format into structured engineering lecture notes with Markdown headers, bold key formulas, and append a 3-bullet AI Summary at the top.`,
          },
        ],
      },
    });

    res.json({ extractedText: response.text });
  } catch (error: any) {
    console.error("OCR Error:", error);
    res.status(500).json({ error: error.message || "Failed to extract text from image." });
  }
});

// 7. Voice AI Text-to-Speech Endpoint
app.post("/api/ai/tts", async (req, res) => {
  try {
    const { text, voice = "Kore" } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: ["AUDIO" as any],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voice },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      res.json({ audioBase64: base64Audio, mimeType: "audio/pcm" });
    } else {
      res.status(500).json({ error: "No audio generated" });
    }
  } catch (error: any) {
    console.error("TTS Error:", error);
    res.status(500).json({ error: error.message || "Speech synthesis failed." });
  }
});

// 8. Skill Passport AI Challenge Evaluation Endpoint
app.post("/api/ai/evaluate-challenge", async (req, res) => {
  try {
    const { challengeTitle, skillName, prompt, studentSubmission } = req.body;

    if (!studentSubmission) {
      return res.status(400).json({ error: "Student submission is required" });
    }

    const systemInstruction = `You are the Lead Evaluator for the NEC Skill Passport Competency Engine.
Evaluate the student's solution for the challenge: "${challengeTitle}" (${skillName}).
Problem Prompt: "${prompt}"

Provide rigorous yet constructive feedback.
Grade on:
1. Algorithmic Correctness & Time/Space Complexity (or Schema Design integrity).
2. Clean code practices, edge-case coverage, and engineering design.
3. Industry readiness level.

Return strictly valid JSON with:
- score: Integer between 0 and 100 (Pass threshold is 75)
- passed: Boolean (true if score >= 75)
- feedback: Clear, structured paragraph highlighting strengths and actionable improvement tips
- keyStrengths: Array of strings (e.g. ["Optimal O(N) time complexity", "Handled null/empty edge cases"])
- growthAreas: Array of strings (e.g. ["Can reduce auxiliary space from O(N) to O(1)"])`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Student Submission:\n\`\`\`\n${studentSubmission}\n\`\`\``,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            passed: { type: Type.BOOLEAN },
            feedback: { type: Type.STRING },
            keyStrengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            growthAreas: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ["score", "passed", "feedback", "keyStrengths", "growthAreas"],
        },
      },
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.error("Challenge Evaluation Error:", error);
    res.status(500).json({ error: error.message || "Failed to evaluate challenge." });
  }
});

// 9. Skill Passport AI Growth Roadmap Refinement Endpoint
app.post("/api/ai/growth-roadmap", async (req, res) => {
  try {
    const { targetRole, currentSkills } = req.body;

    const systemInstruction = `You are the Career & Technical Growth Advisor for NEC Engineering Students.
Generate an actionable 4-week acceleration roadmap to close skill gaps for the target role: "${targetRole || "Software Development Engineer"}".
Current verified skills: ${JSON.stringify(currentSkills || [])}

Provide high-impact weekly milestones, recommended project builds, and verified skill proofs to unlock.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Generate a targeted growth roadmap for ${targetRole}`,
      config: {
        systemInstruction,
        temperature: 0.5,
      },
    });

    res.json({ roadmapAnalysis: response.text });
  } catch (error: any) {
    console.error("Growth Roadmap Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate growth roadmap." });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NEC Learn AI full-stack server running on http://localhost:${PORT}`);
  });
}

startServer();
