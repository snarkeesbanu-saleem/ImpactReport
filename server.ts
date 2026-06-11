import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Resolve paths for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with recommended user-agent header
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("WARNING: GEMINI_API_KEY env variable is not set. Please set it in AI Studio Secrets.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// 1. Report Generation API
app.post("/api/generate-report", async (req, res) => {
  try {
    const { topic, focusArea, tone = "professional", additionalPrompts = "" } = req.body;

    if (!topic) {
      return res.status(400).json({ error: "A research topic is required." });
    }

    const ai = getGeminiClient();
    if (!process.env.GEMINI_API_KEY) {
      return res.status(400).json({
        error: "Gemini API key is missing. Please add your GEMINI_API_KEY in the Secrets panel."
      });
    }

    const systemInstruction = `You are a Senior Social Impact Analyst and Research expert.
Analyze the requested topic meticulously. Focus specifically on real-world scenarios, NGOs, fundraising, volunteering, or education where applicable.
Generate a structured, professional, executive-ready 2-page report file.
Ensure you provide realistic numbers, percentages, trends, and citations. All financial numbers and statistics during your analysis should make logical sense and reflect actual historical trends (up to the current year 2026).
Your response MUST fit the required JSON schema EXACTLY. All fields must be populated with highly intellectual, practical, non-generic details.`;

    const prompt = `Research and write a full data analysis report on:
Topic: "${topic}"
Focus Area: "${focusArea || "General social outreach and quantitative metrics"}"
Tone: "${tone}"
Other Guidelines: "${additionalPrompts}"

Please conduct deep synthesis and return the results directly in the requested JSON structure. Include:
1. Executive Abstract (1-2 rich paragraphs summarizing current paradigms and core problem statements).
2. A problem statement definition.
3. 3-4 key analytical metric points with label, value, change percentages, and explanation.
4. Chart data for showing development/distribution trends over 5 milestones or years (provide descriptive numeric values and keys).
5. 3 comprehensive structured sections covering background context, current challenges, digital interventions/innovations, and operational best practices.
6. 3 highly precise strategic recommendations.
7. Real-world bibliographic/academic references or agency reports.
8. A optimized LinkedIn post drafted to promote these research findings, tagging "InAmigos Foundation" precisely (use "@InAmigos Foundation" or tag text explicitly) with relevant social impact hashtags like #InAmigosFoundation, #SocialImpact, #DataAnalysis, #AIResearch.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: [
            "title",
            "subtitle",
            "author",
            "date",
            "abstract",
            "problemStatement",
            "statistics",
            "chartData",
            "sections",
            "strategicRecommendations",
            "sources",
            "linkedinPostDraft"
          ],
          properties: {
            title: { type: Type.STRING, description: "Main report title, academic and elegant" },
            subtitle: { type: Type.STRING, description: "Descriptive secondary title detailing scope" },
            author: { type: Type.STRING, description: "Authors and affiliations, e.g. 'Social Innovations Group & AI Agent Research Platform'" },
            date: { type: Type.STRING, description: "Current date formatted neatly" },
            abstract: { type: Type.STRING, description: "A detailed 150-200 word summary of findings" },
            problemStatement: { type: Type.STRING, description: "Explicit articulation of the core societal or NGO issue analyzed" },
            statistics: {
              type: Type.ARRAY,
              description: "3 key numerical statistical indicators",
              items: {
                type: Type.OBJECT,
                required: ["label", "value", "change", "interpretation"],
                properties: {
                  label: { type: Type.STRING, description: "Metric name (e.g., 'Primary school retention rate')" },
                  value: { type: Type.STRING, description: "Current numerical value with units (e.g., '78.4%')" },
                  change: { type: Type.STRING, description: "Change trend indicator (e.g., '+4.2% YoY')" },
                  interpretation: { type: Type.STRING, description: "Brief impact analysis of this specific metric" }
                }
              }
            },
            chartData: {
              type: Type.ARRAY,
              description: "5 data points representing historical or project progression over years/milestones",
              items: {
                type: Type.OBJECT,
                required: ["name", "value", "label"],
                properties: {
                  name: { type: Type.STRING, description: "Year or phase label (e.g., '2022', 'Phase 1')" },
                  value: { type: Type.NUMBER, description: "Numeric metric value for chart plotting" },
                  label: { type: Type.STRING, description: "Metric classification category" }
                }
              }
            },
            sections: {
              type: Type.ARRAY,
              description: "3 structured academic chapters of the report",
              items: {
                type: Type.OBJECT,
                required: ["heading", "content", "bullets"],
                properties: {
                  heading: { type: Type.STRING, description: "Chapter or sectional group heading" },
                  content: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "2-3 highly elaborate, fully formulated paragraphs for this section"
                  },
                  bullets: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "3 supportive key empirical insights or data takeaways"
                  }
                }
              }
            },
            strategicRecommendations: {
              type: Type.ARRAY,
              description: "3 precise, actionable strategies resulting from analysis",
              items: {
                type: Type.OBJECT,
                required: ["title", "description", "impact"],
                properties: {
                  title: { type: Type.STRING, description: "Action statement title of recommendation" },
                  description: { type: Type.STRING, description: "Detailed execution methodology" },
                  impact: { type: Type.STRING, description: "Expected impact tier (e.g., 'Critical/High', 'Medium Priority')" }
                }
              }
            },
            sources: {
              type: Type.ARRAY,
              description: "Real-world references, academic papers, and NGO publications used",
              items: {
                type: Type.OBJECT,
                required: ["title", "type", "urlDescription"],
                properties: {
                  title: { type: Type.STRING, description: "Paper, book, or report title with authors and year" },
                  type: { type: Type.STRING, description: "Source type (e.g., 'UNICEF Annual Report', 'Academic Journal')" },
                  urlDescription: { type: Type.STRING, description: "Source link description or DOI" }
                }
              }
            },
            linkedinPostDraft: {
              type: Type.STRING,
              description: "A highly shareable, engaging LinkedIn marketing post tagging InAmigos Foundation and summarizing findings"
            }
          }
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error: any) {
    console.error("Error generating report:", error);
    res.status(500).json({
      error: "An error occurred while generating the report.",
      details: error.message || error
    });
  }
});

// Vite & Static Asset integration
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    // Import Vite on demand for dev mode
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve production static assets
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server fully operational in ${process.env.NODE_ENV || "development"} mode on http://localhost:${PORT}`);
  });
};

// Only start the listener if not running in a serverless environment (like Vercel)
if (!process.env.VERCEL) {
  startServer().catch((err) => {
    console.error("Critical server failure:", err);
  });
}

export default app;
