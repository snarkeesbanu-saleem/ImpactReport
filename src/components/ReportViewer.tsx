import React, { useRef, useState } from "react";
import { ReportData } from "../types";
import { Download, FileText, Printer, CheckCircle, ChevronLeft, ChevronRight, HelpCircle, AlertCircle } from "lucide-react";

interface ReportViewerProps {
  report: ReportData;
}

export default function ReportViewer({ report }: ReportViewerProps) {
  const [activePage, setActivePage] = useState<1 | 2>(1);
  const [chartType, setChartType] = useState<"bar" | "line">("line");
  const [hasDownloadedWord, setHasDownloadedWord] = useState<boolean>(false);
  const [hasSavedPDF, setHasSavedPDF] = useState<boolean>(false);

  // SVG Chart Dimensions
  const chartHeight = 200;
  const chartWidth = 500;
  const padding = 40;

  // Find max value in chart data to scale the SVG dynamically
  const maxVal = Math.max(...report.chartData.map((d) => d.value), 100);
  const pointsCount = report.chartData.length;

  const getSvgCoordinates = (index: number, value: number) => {
    const x = padding + (index * (chartWidth - padding * 2)) / (pointsCount - 1);
    const y = chartHeight - padding - (value * (chartHeight - padding * 2)) / maxVal;
    return { x, y };
  };

  // Generate SVG path for line chart
  const pathData = report.chartData
    .map((d, i) => {
      const { x, y } = getSvgCoordinates(i, d.value);
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  // Generate Area path under the line for the gradient fill
  const areaPathData = pointsCount > 0
    ? `${pathData} L ${getSvgCoordinates(pointsCount - 1, 0).x} ${chartHeight - padding} L ${getSvgCoordinates(0, 0).x} ${chartHeight - padding} Z`
    : "";

  // Function to download the report as a .doc file (HTML formatting supported by MS Word)
  const downloadWordDoc = () => {
    const header = `<html xmlns:o='urn:schemas-microsoft-com:office:office' 
          xmlns:w='urn:schemas-microsoft-com:office:word' 
          xmlns='http://www.w3.org/TR/REC-html40'>
          <head>
            <meta charset='utf-8'>
            <title>${report.title}</title>
            <style>
              body { font-family: 'Century Gothic', Arial, sans-serif; line-height: 1.6; color: #2D3748; padding: 20px; }
              h1 { font-family: 'Georgia', serif; font-size: 26pt; color: #1A365D; border-bottom: 2px solid #E2E8F0; padding-bottom: 10px; margin-top: 30pt; }
              h2 { font-family: 'Georgia', serif; font-size: 16pt; color: #2C5282; margin-top: 20pt; border-bottom: 1px solid #EDF2F7; padding-bottom: 5px;}
              h3 { font-family: 'Georgia', serif; font-size: 12pt; color: #2B6CB0; text-transform: uppercase; letter-spacing: 1px; }
              .author { font-size: 11pt; font-weight: bold; color: #4A5568; margin-bottom: 5px; }
              .date { font-size: 10pt; color: #718096; margin-bottom: 30px; }
              .abstract-box { background-color: #F7FAFC; border-left: 4px solid #319795; padding: 15px; margin: 20px 0; font-style: italic; }
              .problem-statement { border: 1px solid #E2E8F0; background-color: #FFFDF5; padding: 15px; margin: 20px 0; color: #B7791F; border-left: 4px solid #D69E2E; }
              .metric-card { display: inline-block; width: 30%; border: 1px solid #E2E8F0; padding: 10px; margin: 5px; vertical-align: top; background-color: #F8FAFC; text-align: center; }
              .metric-value { font-size: 18pt; font-weight: bold; color: #2B6CB0; }
              .metric-label { font-size: 9pt; font-weight: bold; color: #4A5568; }
              .metric-change { font-size: 8pt; color: #319795; }
              .bullet-list { margin: 10px 0 20px 20px; padding: 0; }
              .bullet-item { margin-bottom: 5px; color: #4A5568; }
              .rec-card { border-left: 3px solid #319795; padding-left: 15px; margin-bottom: 15px; }
              .rec-title { font-weight: bold; color: #2C5282; }
              .source-card { font-size: 10pt; margin-bottom: 10px; border-bottom: 1px dashed #E2E8F0; padding-bottom: 5px; }
            </style>
          </head>
          <body>`;

    const footer = `</body></html>`;

    const abstractBox = `
      <div class="abstract-box">
        <strong>EXECUTIVE ABSTRACT:</strong><br/>
        ${report.abstract}
      </div>`;

    const problemBox = `
      <div class="problem-statement">
        <strong>THE PROBLEM STATEMENT:</strong><br/>
        ${report.problemStatement}
      </div>`;

    const metricsHtml = `
      <div style="margin: 20px 0; text-align: center;">
        ${report.statistics.map(stat => `
          <div class="metric-card">
            <div class="metric-value">${stat.value}</div>
            <div class="metric-label">${stat.label}</div>
            <div class="metric-change">${stat.change}</div>
            <div style="font-size: 8pt; color: #718096; margin-top: 5px;">${stat.interpretation}</div>
          </div>
        `).join("")}
      </div>`;

    const sectionsHtml = report.sections.map(sec => `
      <h2>${sec.heading}</h2>
      ${sec.content.map(p => `<p>${p}</p>`).join("")}
      <h3>Key Strategic Deliverables</h3>
      <ul class="bullet-list">
        ${sec.bullets.map(b => `<li class="bullet-item">${b}</li>`).join("")}
      </ul>
    `).join("");

    const recsHtml = `
      <h2>Strategic Action Guidelines</h2>
      ${report.strategicRecommendations.map(rec => `
        <div class="rec-card">
          <div class="rec-title">${rec.title} [Priority: ${rec.impact}]</div>
          <p style="margin: 5px 0 15px 0; font-size: 11pt; color: #4A5568;">${rec.description}</p>
        </div>
      `).join("")}
    `;

    const sourcesHtml = `
      <h2>Academic Synthesis & Bibliography</h2>
      ${report.sources.map(src => `
        <div class="source-card">
          <strong>${src.title}</strong> - <em>${src.type}</em><br/>
          <span style="font-size: 9pt; color: #718096;">Registry: ${src.urlDescription}</span>
        </div>
      `).join("")}
    `;

    const fullHtml = `
      <h1>${report.title}</h1>
      <p style="font-size: 14pt; font-style: italic; color: #4A5568; margin-bottom: 15px;">${report.subtitle}</p>
      <div class="author">Research Lead: ${report.author}</div>
      <div class="date">Publication Date: ${report.date}</div>
      ${abstractBox}
      ${problemBox}
      ${metricsHtml}
      ${sectionsHtml}
      ${recsHtml}
      ${sourcesHtml}
    `;

    const source = "data:application/msword;charset=utf-8," + encodeURIComponent(header + fullHtml + footer);
    const fileDownload = document.createElement("a");
    document.body.appendChild(fileDownload);
    fileDownload.href = source;
    fileDownload.download = `${report.title.toLowerCase().replace(/\s+/g, "-")}-report.doc`;
    fileDownload.click();
    document.body.removeChild(fileDownload);
    setHasDownloadedWord(true);
  };

  // Print friendly PDF trigger
  const triggerPrint = () => {
    window.print();
    setHasSavedPDF(true);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Document Controlling Toolbar */}
      <div id="no-print-toolbar" className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-white p-4 shadow-xs">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-sans text-sm font-semibold text-gray-900">Interactive Document Panel</h3>
            <p className="text-xs text-slate-500">Preview as 2-page print layout</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Page Selector Buttons */}
          <div className="mr-2 flex items-center bg-gray-50 p-1 rounded-lg border border-gray-200 text-xs">
            <button
              onClick={() => setActivePage(1)}
              className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                activePage === 1 ? "bg-white text-gray-900 shadow-xs" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              Page 1: Context
            </button>
            <button
              onClick={() => setActivePage(2)}
              className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                activePage === 2 ? "bg-white text-gray-900 shadow-xs" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              Page 2: Analysis & Recommendations
            </button>
          </div>

          <button
            onClick={downloadWordDoc}
            title="Download formatted MS Word document"
            className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              hasDownloadedWord
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-gray-200 bg-white hover:bg-gray-50 text-gray-700"
            }`}
          >
            {hasDownloadedWord ? <CheckCircle className="h-4.5 w-4.5 text-emerald-600" /> : <Download className="h-4.5 w-4.5" />}
            <span>Word (.doc)</span>
          </button>

          <button
            onClick={triggerPrint}
            title="Save as PDF or print report"
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-white transition-colors ${
              hasSavedPDF
                ? "bg-emerald-600 hover:bg-emerald-700"
                : "bg-slate-900 hover:bg-slate-800"
            }`}
          >
            <Printer className="h-4.5 w-4.5" />
            <span>PDF/Print</span>
          </button>
        </div>
      </div>

      {/* Main Report Container - mimicking dual-page elegant presentation */}
      <div className="flex-1 overflow-y-auto bg-slate-100/60 p-4 sm:p-6 md:p-8 select-text print:bg-white print:p-0 print:overflow-visible">
        {/* Print only instructions */}
        <div className="hidden print:block text-center text-xs text-gray-500 mb-6 italic">
          AI-Powered Data Analysis Report — Designed specifically for the InAmigos Social Impact Initiative.
        </div>

        {/* Paper Container layout (mimics a professional research report) */}
        <div className="mx-auto max-w-4xl border border-gray-200 bg-white p-8 sm:p-12 shadow-md hover:shadow-lg transition-shadow duration-300 rounded-lg min-h-[1100px] flex flex-col justify-between print:border-none print:shadow-none print:p-0 print:m-0 print:rounded-none">
          
          {/* HEADER METADATA BLOCK */}
          <div className="border-b-4 border-emerald-700 pb-6 mb-8 text-left">
            <div className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold tracking-wider text-emerald-800 uppercase mb-3">
              Research Synthesis Paper
            </div>
            <h1 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-2 leading-tight">
              {report.title}
            </h1>
            <p className="font-sans text-sm sm:text-base italic text-emerald-800 font-medium mb-4">
              {report.subtitle}
            </p>
            <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-500 mt-2 pt-2 border-t border-slate-100">
              <div>
                <span className="font-semibold text-slate-700">Principal Author:</span> {report.author}
              </div>
              <div className="font-mono">
                <span className="font-semibold text-slate-700 font-sans">Date:</span> {report.date}
              </div>
            </div>
          </div>

          {/* PAGE 1 CONTENT */}
          {activePage === 1 ? (
            <div className="flex-1 animate-fade-in text-left">
              
              {/* Executive Abstract Box */}
              <div className="mb-6 rounded-r-xl border-l-4 border-emerald-600 bg-emerald-50/50 p-5 shadow-xs">
                <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2 flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4" />
                  Executive Abstract
                </h3>
                <p className="font-sans text-sm leading-relaxed text-slate-700 italic">
                  {report.abstract}
                </p>
              </div>

              {/* Problem Definition Block */}
              <div className="mb-8 p-5 bg-amber-50/30 rounded-xl border border-amber-200/50">
                <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-amber-800 mb-2 flex items-center gap-1.5">
                  <AlertCircle className="h-4 w-4" />
                  Core Societal Problem Statement
                </h3>
                <p className="font-sans text-sm leading-relaxed text-slate-700">
                  {report.problemStatement}
                </p>
              </div>

              {/* Statistics Card Deck */}
              <div className="mb-8">
                <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">
                  SURVEY METRICS (POST-INTERVENTION INDICATORS)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {report.statistics.map((stat, i) => (
                    <div key={i} className="rounded-xl border border-slate-100 bg-slate-50/40 p-4 hover:bg-slate-50 transition-colors">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Indicator {i+1}</span>
                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">{stat.change}</span>
                      </div>
                      <div className="font-mono text-2xl font-black text-slate-900 leading-tight mb-1">{stat.value}</div>
                      <div className="font-sans text-xs font-semibold text-slate-700 mb-1.5">{stat.label}</div>
                      <p className="text-[11px] leading-relaxed text-slate-500">{stat.interpretation}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 1 Narrative (Background diagnostics) */}
              {report.sections[0] && (
                <div className="mb-6">
                  <h2 className="font-sans text-lg font-bold text-slate-900 mb-3 border-b border-gray-100 pb-1.5">
                    {report.sections[0].heading}
                  </h2>
                  <div className="space-y-3">
                    {report.sections[0].content.map((p, i) => (
                      <p key={i} className="font-sans text-sm text-slate-600 leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </div>
                  <div className="mt-4 bg-slate-50 p-4 rounded-lg">
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Key Section Takeaways:</h4>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {report.sections[0].bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* User Instruction Reminder inside Preview */}
              <div className="mt-8 flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-indigo-50/20 text-xs">
                <span className="text-slate-500 flex items-center gap-1"><HelpCircle className="h-4 w-4" /> Review statistics before exporting. Proceed to Page 2 for recommendations.</span>
                <button onClick={() => setActivePage(2)} className="text-emerald-700 font-bold hover:underline">Next Page &rarr;</button>
              </div>

            </div>
          ) : (
            
            // PAGE 2 CONTENT
            <div className="flex-1 animate-fade-in text-left">
              
              {/* Dynamic Inline Native SVG Chart */}
              <div className="mb-8 border border-slate-100 rounded-xl bg-slate-50 p-5">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-500">Longitudinal Trend Progress</h3>
                    <p className="text-[10px] text-slate-400">Interventional metrics visualizer</p>
                  </div>
                  <div className="flex bg-white p-0.5 rounded-lg border border-gray-200 text-[10px] shadow-2xs">
                    <button
                      onClick={() => setChartType("line")}
                      className={`px-2 py-1 rounded-md font-medium ${
                        chartType === "line" ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-900"
                      }`}
                    >
                      Line Trace
                    </button>
                    <button
                      onClick={() => setChartType("bar")}
                      className={`px-2 py-1 rounded-md font-medium ${
                        chartType === "bar" ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-900"
                      }`}
                    >
                      Bento Bars
                    </button>
                  </div>
                </div>

                {/* SVG Visual Canvas */}
                <div className="relative flex justify-center bg-white rounded-lg border border-slate-100 p-2 overflow-x-auto">
                  <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="h-48 w-full max-w-[500px]">
                    <defs>
                      <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                      </linearGradient>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#047857" />
                        <stop offset="100%" stopColor="#10b981" />
                      </linearGradient>
                    </defs>

                    {/* Y-Axis Gridlines */}
                    {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
                      const y = padding + ratio * (chartHeight - padding * 2);
                      const displayVal = Math.round(maxVal * (1 - ratio));
                      return (
                        <g key={i} className="opacity-40">
                          <line
                            x1={padding}
                            y1={y}
                            x2={chartWidth - padding}
                            y2={y}
                            stroke="#e2e8f0"
                            strokeWidth="1"
                            strokeDasharray="4"
                          />
                          <text x={padding - 8} y={y + 4} textAnchor="end" fontSize="9" fill="#94a3b8" fontFamily="sans-serif">
                            {displayVal}
                          </text>
                        </g>
                      );
                    })}

                    {/* Plot rendering */}
                    {chartType === "line" ? (
                      <>
                        {/* Area shading */}
                        <path d={areaPathData} fill="url(#chartGradient)" />
                        {/* Line path */}
                        <path d={pathData} fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        {/* Bullet markers */}
                        {report.chartData.map((d, i) => {
                          const { x, y } = getSvgCoordinates(i, d.value);
                          return (
                            <g key={i}>
                              <circle cx={x} cy={y} r="6" fill="#ffffff" stroke="#059669" strokeWidth="2.5" />
                              <circle cx={x} cy={y} r="2.5" fill="#059669" />
                              {/* Inline label tag */}
                              <text x={x} y={y - 12} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#047857" fontFamily="monospace">
                                {d.value}
                              </text>
                            </g>
                          );
                        })}
                      </>
                    ) : (
                      // Bar chart rendering
                      report.chartData.map((d, i) => {
                        const { x, y } = getSvgCoordinates(i, d.value);
                        const barWidth = 26;
                        const xOffset = x - barWidth / 2;
                        const groundY = chartHeight - padding;
                        const barHeight = Math.max(groundY - y, 5);
                        return (
                          <g key={i}>
                            <rect
                              x={xOffset}
                              y={y}
                              width={barWidth}
                              height={barHeight}
                              rx="3"
                              fill="url(#barGradient)"
                            />
                            {/* Value label on top */}
                            <text x={x} y={y - 6} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0f172a" fontFamily="monospace">
                              {d.value}
                            </text>
                          </g>
                        );
                      })
                    )}

                    {/* X-Axis labels */}
                    {report.chartData.map((d, i) => {
                      const { x } = getSvgCoordinates(i, 0);
                      return (
                        <text
                          key={i}
                          x={x}
                          y={chartHeight - padding + 16}
                          textAnchor="middle"
                          fontSize="9"
                          fontWeight="medium"
                          fill="#64748b"
                          fontFamily="sans-serif"
                        >
                          {d.name.replace("Year ", "")}
                        </text>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Sections 2 and 3 narratives */}
              {report.sections.slice(1).map((sec, idx) => (
                <div key={idx} className="mb-6">
                  <h2 className="font-sans text-md font-bold text-slate-900 mb-3 border-b border-gray-100 pb-1.5 flex items-center justify-between">
                    <span>{sec.heading}</span>
                    <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full uppercase tracking-wider">Chapter {idx + 2}</span>
                  </h2>
                  <div className="space-y-3 mb-3">
                    {sec.content.map((p, i) => (
                      <p key={i} className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Technical Insight Focus:</h4>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {sec.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}

              {/* Recommendations Section */}
              <div className="mb-8 mt-8 border-t-2 border-slate-100 pt-6">
                <h3 className="font-sans text-xs font-extrabold uppercase tracking-widest text-[#047857] mb-4">
                  CORE STRATEGIC RECOMMENDATIONS
                </h3>
                <div className="space-y-4">
                  {report.strategicRecommendations.map((rec, i) => (
                    <div key={i} className="flex gap-3 bg-emerald-50/20 border-l-4 border-emerald-600 p-4 rounded-r-lg">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-800">
                        {i+1}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-sans text-sm font-bold text-slate-900">{rec.title}</h4>
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded-sm bg-orange-100 text-orange-800 uppercase tracking-widest">
                            {rec.impact}
                          </span>
                        </div>
                        <p className="font-sans text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                          {rec.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sources Bibliography block */}
              <div className="mt-8 border-t border-slate-100 pt-6">
                <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
                  BIBLIOGRAPHY & INTELLECTUAL CREDIT
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {report.sources.map((src, i) => (
                    <div key={i} className="rounded-lg border border-slate-100 p-3 bg-white/50 text-left">
                      <p className="text-xs font-semibold text-slate-800 leading-tight mb-1">{src.title}</p>
                      <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                        <span>Cluster: {src.type}</span>
                        <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded-xs">{src.urlDescription}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* Institutional Stamp Footer */}
          <div className="mt-12 border-t border-gray-100 pt-4 flex flex-wrap justify-between items-center text-[10px] text-slate-400 gap-2">
            <div>Research compilation backed by advanced GenAI platforms.</div>
            <div className="font-mono flex items-center gap-1.5 text-[8px] uppercase tracking-wider bg-slate-100 px-2 py-1 rounded">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Document Verification Code: ISR-{report.title.slice(0,3).toUpperCase()}-2026
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
