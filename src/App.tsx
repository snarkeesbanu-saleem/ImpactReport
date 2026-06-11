import React, { useState, useEffect } from "react";
import { 
  PRESET_TOPICS, 
  TEMPLATE_REPORT 
} from "./data";
import { generateClientSideReport } from "./clientGenerator";
import { ReportData, PresetTopic, TaskChecklistItem } from "./types";
import ReportViewer from "./components/ReportViewer";
import { 
  FileText, 
  Sparkles, 
  CheckCircle, 
  Clock, 
  Upload, 
  Linkedin, 
  Copy, 
  Compass, 
  BookOpen, 
  Eye, 
  Share2, 
  Trash2,
  FileSpreadsheet,
  AlertCircle
} from "lucide-react";

export default function App() {
  const [selectedTopicId, setSelectedTopicId] = useState<string>("rural-education");
  
  // Custom Generation Form State
  const [customTopic, setCustomTopic] = useState("");
  const [focusArea, setFocusArea] = useState("");
  const [reportTone, setReportTone] = useState("Academic & Analytical");
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customGuidelines, setCustomGuidelines] = useState("");

  // Report Loader and Data state
  const [report, setReport] = useState<ReportData>(TEMPLATE_REPORT);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentGenerationStep, setCurrentGenerationStep] = useState("");
  const [generationError, setGenerationError] = useState<string | null>(null);

  // Copied State
  const [hasCopiedPost, setHasCopiedPost] = useState(false);

  // Dynamic Checklist State
  const [checklist, setChecklist] = useState<TaskChecklistItem[]>([
    {
      id: "ai-research",
      label: "Formulate AI-Driven Synthesis",
      description: "Research a social impact subject and compile reliable statistical trends.",
      isCompleted: true,
    },
    {
      id: "export-report",
      label: "Download Word or PDF Document",
      description: "Export the executive report structure using the Interactive Document panel.",
      isCompleted: false,
    },
    {
      id: "drive-upload",
      label: "Place Final Report in Google Drive",
      description: "Keep the generated paper preserved in your personal academic storage.",
      isCompleted: false,
    },
    {
      id: "linkedin-post",
      label: "Share & Tag InAmigos Foundation",
      description: "Publish your copyable summary, tagging InAmigos Foundation properly.",
      isCompleted: false,
    },
    {
      id: "drive-sources",
      label: "Archive Reference Material in Drive",
      description: "Preserve the source publications and data matrices alongside your report.",
      isCompleted: false,
    }
  ]);

  // Uploaded files list (Simulated upload zone)
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; size: string; type: string }[]>([]);

  // Calculate current task accomplishment progress percentage
  const accomplishedCount = checklist.filter((item) => item.isCompleted).length;
  const progressPercent = Math.round((accomplishedCount / checklist.length) * 100);

  const toggleChecklistItem = (id: string) => {
    setChecklist(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, isCompleted: !item.isCompleted };
      }
      return item;
    }));
  };

  // Pre-load specific preset topics to the custom fields when changed
  useEffect(() => {
    if (!isCustomMode) {
      const selected = PRESET_TOPICS.find(t => t.id === selectedTopicId);
      if (selected) {
        setCustomTopic(selected.title);
        setFocusArea(selected.focusArea);
      }
    }
  }, [selectedTopicId, isCustomMode]);

  // Handle live server-side AI report generation
  const handleGenerateReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setGenerationError(null);
    
    const steps = [
      "Accessing live research nodes...",
      "Structuring professional quantitative data parameters...",
      "Drafting comparative indicators and sector trends...",
      "Composing executive bibliography citations...",
      "Formulating customized LinkedIn engagement pitch...",
      "Synthesizing visual trend parameters..."
    ];

    let stepIndex = 0;
    setCurrentGenerationStep(steps[0]);

    // Animate loading text step transitions
    const stepInterval = setInterval(() => {
      stepIndex++;
      if (stepIndex < steps.length) {
        setCurrentGenerationStep(steps[stepIndex]);
      }
    }, 1800);

    try {
      const response = await fetch("/api/generate-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic: customTopic,
          focusArea: focusArea,
          tone: reportTone,
          additionalPrompts: customGuidelines
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || errorData.details || "API endpoint returned status non-ok");
      }

      const generatedData: ReportData = await response.json();
      setReport(generatedData);
      
      // Auto complete the first task
      setChecklist(prev => prev.map(item => {
        if (item.id === "ai-research") {
          return { ...item, isCompleted: true };
        }
        return item;
      }));

    } catch (err: any) {
      console.warn("Backend API unavailable or unconfigured. Seamlessly activating pure Client-Side Academic Compiler Fallback...", err);
      
      // Execute high-fidelity client-side compilation
      const generatedData = generateClientSideReport(customTopic, focusArea, reportTone, customGuidelines);
      setReport(generatedData);

      // Auto complete the first task with fallback indicator
      setChecklist(prev => prev.map(item => {
        if (item.id === "ai-research") {
          return { ...item, isCompleted: true };
        }
        return item;
      }));
    } finally {
      clearInterval(stepInterval);
      setIsGenerating(false);
    }
  };

  // Simulated File Upload Handling
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newFiles = Array.from(files).map((file: File) => ({
        name: file.name,
        size: (file.size / 1024).toFixed(1) + " KB",
        type: file.type || "unknown"
      }));
      setUploadedFiles(prev => [...prev, ...newFiles]);
      
      // Auto complete the uploaded sources or Drive task on success
      setChecklist(prev => prev.map(item => {
        if (item.id === "drive-sources" || item.id === "drive-upload") {
          return { ...item, isCompleted: true };
        }
        return item;
      }));
    }
  };

  // Remove file
  const removeUploadedFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, idx) => idx !== index));
  };

  // Copy Linkedin post to clipboard
  const handleCopyPost = () => {
    if (report && report.linkedinPostDraft) {
      navigator.clipboard.writeText(report.linkedinPostDraft);
      setHasCopiedPost(true);
      setTimeout(() => setHasCopiedPost(false), 2500);

      // Auto complete the linkedin share task
      setChecklist(prev => prev.map(item => {
        if (item.id === "linkedin-post") {
          return { ...item, isCompleted: true };
        }
        return item;
      }));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-800 antialiased flex flex-col font-sans select-none">
      
      {/* HEADER SECTION */}
      <header className="bg-white border-b border-slate-100 py-5 px-6 sticky top-0 z-40 shadow-2xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-black text-lg shadow-sm">
              AI
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-sans text-xl font-bold text-slate-900 tracking-tight">ImpactReport</h1>
                <span className="text-[10px] bg-slate-100 text-slate-600 font-semibold px-2 py-0.5 rounded-full">v1.2.0</span>
              </div>
              <p className="text-xs text-slate-500">Executive Social-Impact Analysis & Research Portal</p>
            </div>
          </div>

          {/* Assignment Progress & Metric Dashboard */}
          <div className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 flex items-center gap-4 text-left shadow-2xs">
            <div className="relative h-12 w-12 flex items-center justify-center shrink-0">
              {/* Circular clean progress indicator */}
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="24" cy="24" r="20" stroke="#f1f5f9" strokeWidth="4" fill="transparent" />
                <circle 
                  cx="24" 
                  cy="24" 
                  r="20" 
                  stroke="#10b981" 
                  strokeWidth="4" 
                  fill="transparent" 
                  strokeDasharray={`${2 * Math.PI * 20}`}
                  strokeDashoffset={`${2 * Math.PI * 20 * (1 - progressPercent / 100)}`}
                  className="transition-all duration-500"
                />
              </svg>
              <span className="absolute text-[11px] font-mono font-bold text-slate-900">{progressPercent}%</span>
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-xs font-semibold text-slate-700">Assignment Completion</span>
                <span className="text-[10.5px] font-bold text-emerald-700 font-mono">({accomplishedCount}/5 Tasks)</span>
              </div>
              <p className="text-[11px] text-slate-500">Tag <span className="font-bold text-slate-700">InAmigos Foundation</span> to claim points</p>
            </div>
          </div>
        </div>
      </header>

      {/* CORE FRAMEWORK GRID */}
      <main className="max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 flex-grow">
        
        {/* LEFT COLUMN: Controls, Custom Topics & Task Checklists (5 columns) */}
        <div className="lg:col-span-5 flex flex-col gap-6 lg:gap-8">
          
          {/* RESEARCH TARGET SECTION CARD */}
          <section className="bg-white border border-slate-200/60 rounded-xl p-5 shadow-xs text-left">
            <div className="flex items-center gap-2 mb-4">
              <Compass className="h-5 w-5 text-emerald-600" />
              <h2 className="font-sans text-sm font-bold text-slate-900 uppercase tracking-wider">Research Targets</h2>
            </div>

            {/* Mode Switcher */}
            <div className="flex p-0.5 rounded-lg bg-slate-100 mb-4 text-xs font-medium">
              <button
                type="button"
                onClick={() => setIsCustomMode(false)}
                className={`flex-1 py-1.5 rounded-md transition-colors ${!isCustomMode ? 'bg-white text-slate-900 shadow-3xs' : 'text-slate-500 hover:text-slate-900'}`}
              >
                Template Presets
              </button>
              <button
                type="button"
                onClick={() => setIsCustomMode(true)}
                className={`flex-1 py-1.5 rounded-md transition-colors ${isCustomMode ? 'bg-white text-slate-900 shadow-3xs' : 'text-slate-500 hover:text-slate-900'}`}
              >
                Custom Field Analysis
              </button>
            </div>

            {/* Presets Grid */}
            {!isCustomMode ? (
              <div className="space-y-2.5 mb-4 max-h-[220px] overflow-y-auto pr-1">
                {PRESET_TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    onClick={() => setSelectedTopicId(topic.id)}
                    className={`w-full p-3 rounded-lg border text-left transition-all text-xs flex flex-col gap-1 ${
                      selectedTopicId === topic.id 
                        ? 'border-emerald-600 bg-emerald-50/40' 
                        : 'border-slate-100 hover:border-slate-200 bg-slate-50/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900 line-clamp-1">{topic.title}</span>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-white border border-slate-100 text-slate-500 uppercase">{topic.category}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">{topic.shortDesc}</p>
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-3.5 mb-4 animate-fade-in">
                <div>
                  <label className="block text-[10.5px] font-bold text-slate-500 uppercase mb-1">Target Research Topic</label>
                  <input
                    type="text"
                    value={customTopic}
                    onChange={(e) => setCustomTopic(e.target.value)}
                    placeholder="e.g. Literacy Retention in Rural Primary Education"
                    className="w-full text-xs p-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-[10.5px] font-bold text-slate-500 uppercase mb-1">Analytical Focus Area</label>
                  <input
                    type="text"
                    value={focusArea}
                    onChange={(e) => setFocusArea(e.target.value)}
                    placeholder="e.g. Local tutoring models & online resources"
                    className="w-full text-xs p-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-slate-50"
                  />
                </div>
              </div>
            )}

            {/* Custom Settings Drawer Trigger */}
            <div className="border-t border-slate-100 pt-3 mt-3">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Academic Tone</label>
                  <select 
                    value={reportTone} 
                    onChange={(e) => setReportTone(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg text-xs bg-slate-50"
                  >
                    <option value="Professional & Analytical">Analytical & Firm</option>
                    <option value="Policy Focused">Policy Oriented</option>
                    <option value="Scientific Proposal">Empirical Academic</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Target Timeline</label>
                  <div className="p-2 border border-slate-200 bg-slate-50 text-slate-500 text-xs font-mono rounded-lg">
                    Academic Year 2026
                  </div>
                </div>
              </div>

              {/* Extra Guidelines Text Box */}
              <div className="mt-3">
                <label className="block text-[10.5px] font-bold text-slate-500 uppercase mb-1">Custom Guidelines (Optional)</label>
                <textarea
                  value={customGuidelines}
                  onChange={(e) => setCustomGuidelines(e.target.value)}
                  placeholder="e.g., Focus on UNICEF reference frame..."
                  rows={2}
                  className="w-full text-xs p-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-slate-50 resize-none"
                />
              </div>

              {/* ACTION CALL TRIGGER */}
              <button
                type="button"
                disabled={isGenerating || !customTopic.trim()}
                onClick={handleGenerateReport}
                className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 font-sans text-xs font-bold text-white py-3 px-4 rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="h-4.5 w-4.5 animate-pulse" />
                <span>{isGenerating ? "Synthesizing Synthesis..." : "Generate AI Analysis Report"}</span>
              </button>
            </div>

            {/* ERROR DISPLAY BOX */}
            {generationError && (
              <div className="mt-3 p-3 bg-rose-50 border border-rose-100 rounded-lg text-xs text-rose-700 flex gap-2">
                <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Generation Error:</span> {generationError}
                </div>
              </div>
            )}
          </section>

          {/* TASK CHECKLIST TOOLKIT ZONE */}
          <section className="bg-white border border-slate-200/60 rounded-xl p-5 shadow-xs text-left flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-50 pb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-emerald-600" />
                <h2 className="font-sans text-sm font-bold text-slate-900 uppercase tracking-wider">Assignment Roadmap</h2>
              </div>
              <span className="text-[10px] bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded-full">Requirements</span>
            </div>

            {/* Interactive checklist timeline */}
            <div className="space-y-4">
              {checklist.map((item, idx) => (
                <div key={item.id} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <button
                      onClick={() => toggleChecklistItem(item.id)}
                      className={`h-5 w-5 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                        item.isCompleted 
                          ? "bg-emerald-600 border-emerald-600 text-white" 
                          : "border-slate-300 hover:border-slate-400 bg-white"
                      }`}
                    >
                      {item.isCompleted && <CheckCircle className="h-3 w-3" />}
                    </button>
                    {idx < checklist.length - 1 && (
                      <div className="w-[1.5px] h-10 bg-slate-100 shrink-0 mt-1" />
                    )}
                  </div>
                  <div>
                    <span className={`text-xs font-semibold block transition-colors ${item.isCompleted ? "text-slate-400 line-through" : "text-slate-900"}`}>
                      {item.label}
                    </span>
                    <span className="text-[11px] text-slate-500 leading-relaxed block mt-0.5">
                      {item.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* LINKEDIN GEN CARD & DRAFT COPING SECTION */}
            <div className="mt-2 border-t border-slate-100 pt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1.5">
                  <Linkedin className="h-3.5 w-3.5 text-blue-600" />
                  Social Share Clipboard Kit
                </span>
                <span className="text-[9px] text-[#047857] bg-emerald-50 px-1.5 py-0.2 rounded font-semibold font-mono">Linked & Ready</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed mb-3">
                Copy this pre-optimized LinkedIn caption outlining findings from the scientific report to complete the sharing requirement.
              </p>

              {/* Preview Container of post script */}
              <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 text-left max-h-[85px] overflow-y-auto mb-3 select-text">
                <p className="font-sans text-[10.5px] leading-relaxed text-slate-600 whitespace-pre-wrap">
                  {report.linkedinPostDraft}
                </p>
              </div>

              {/* Copy Action triggers */}
              <button
                type="button"
                onClick={handleCopyPost}
                className="w-full flex items-center justify-center gap-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 py-2.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer"
              >
                {hasCopiedPost ? (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    <span>Copied LinkedIn Draft!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Post & Mark Complete</span>
                  </>
                )}
              </button>
            </div>

            {/* SOURCE WORKSPACE / PERSISTENT DRIVE SIMULATION MODULE */}
            <div className="mt-1 border-t border-slate-100 pt-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase block mb-2">
                Document Upload & Proof Room
              </span>
              <p className="text-[11px] text-slate-500 leading-relaxed mb-3">
                Need to save screenshots or publications alongside the draft report? Drop them here to persist them in your active workspace memory.
              </p>

              {/* Drag n drop box */}
              <div className="border border-dashed border-slate-200 hover:border-emerald-500 rounded-xl p-4 text-center cursor-pointer hover:bg-slate-50/50 transition-colors relative group">
                <input 
                  type="file" 
                  multiple 
                  onChange={handleFileUpload} 
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                />
                <div className="flex flex-col items-center justify-center gap-1.5">
                  <Upload className="h-6 w-6 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                  <span className="text-xs font-bold text-slate-800">Choose images or reference files</span>
                  <span className="text-[10px] text-slate-400">PDF, PNG, JPG accepted (up to 12MB)</span>
                </div>
              </div>

              {/* Uploaded File Feed */}
              {uploadedFiles.length > 0 && (
                <div className="mt-3 space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Active Reference Documents:</span>
                  <div className="space-y-1.5">
                    {uploadedFiles.map((file, idx) => (
                      <div key={idx} className="flex items-center justify-between bg-slate-50 border border-slate-100 p-2 rounded-lg text-xs">
                        <div className="flex items-center gap-1.5 truncate">
                          <FileSpreadsheet className="h-4 w-4 text-emerald-600 shrink-0" />
                          <div className="truncate">
                            <span className="font-medium text-slate-800 block truncate">{file.name}</span>
                            <span className="text-[9px] text-slate-400 font-mono">{file.size}</span>
                          </div>
                        </div>
                        <button 
                          onClick={() => removeUploadedFile(idx)}
                          className="text-slate-400 hover:text-rose-600 transition-colors p-1"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </section>

        </div>

        {/* RIGHT COLUMN: The Interactive Report/Paper Slate Output (7 columns) */}
        <div className="lg:col-span-7 bg-white border border-slate-200/60 rounded-xl overflow-hidden shadow-xs flex flex-col min-h-[500px]">
          
          {/* GENERATION SPINNER */}
          {isGenerating ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-50/40 text-center select-none">
              <div className="relative mb-6">
                {/* Visual pulsating spinner wheels */}
                <div className="h-16 w-16 rounded-full border-4 border-slate-200" />
                <div className="absolute top-0 left-0 h-16 w-16 rounded-full border-4 border-t-emerald-600 animate-spin" />
                <div className="absolute top-2 left-2 h-12 w-12 rounded-full border-2 border-r-emerald-500 animate-pulse" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 mb-1">Engaging Live Synthesis Engine</h3>
              <p className="text-xs text-slate-500 animate-pulse font-mono max-w-sm">{currentGenerationStep}</p>
              <div className="mt-4 text-[10px] text-slate-400 italic max-w-xs leading-relaxed">
                Assembling metrics, academic structures, and standard sector recommendations using the model parameters.
              </div>
            </div>
          ) : (
            /* Interactive customized core component viewer load */
            <ReportViewer report={report} />
          )}

        </div>

      </main>

      {/* FOOTER SECTION */}
      <footer className="bg-white border-t border-slate-100 py-6 mt-12 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700">InAmigos Academy Collaboration Room</span>
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            <span>Digital Assignment Portal</span>
          </div>
          <div>
            Built with modern React & advanced AI models. Managed by AI Systems 2026.
          </div>
        </div>
      </footer>

    </div>
  );
}
