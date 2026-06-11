# AI Social Impact Report Generator 🤖📈

An executive research platform designed to automate, analyze, structure, and synthesize professional data analysis reports focusing on non-profit initiatives, NGO efficiency, socio-economic research, educational tools, and grassroots civic engagement.

---

## 🌟 Overview

This full-stack analytical web platform integrates quantitative research modeling with a seamless publishing interface. Users can define custom social impact topics, run deep academic synthesis, and output highly comprehensive, print-ready 2-page reports. It includes embedded data visualizers, customized strategic recommendations, structured bibliography compilation, and copyable marketing outputs optimized to share and support non-profit awareness.

## 🚀 Key Architectural Features

- **Interactive 2-Page Document Preview:** Real-time multi-page preview formatted precisely to match professional, academic visual guidelines (using spacious margins, display typography hierarchy, and structured layout templates).
- **Advanced Dynamic SVG Charting Engine:** Interactive visual data indicators showcasing longitudinal trend progress with instant toggling between **Line Trace** and **Bento Bar** configurations.
- **Multimodal Document Exporting:**
  - **Formatted Word Document (.doc):** Direct-to-file XML-formatted binary generation preserving tables, citations, block quotes, and typographic elements.
  - **Single-Click PDF / Print Compilation:** CSS `@media print` rules customized for web outputs, removing interface sidebars and toolbars to create a pristine 2-page paper layout.
- **Copy-to-Clipboard Social Share Kits:** Pre-formatted, highly engaging captions prepared directly from research data structures, complete with social proof formatting and strategic organization references.
- **Support Material Proof Room:** Drag-and-drop sandbox area supporting the attachment and persistent layout storage of field photos, secondary PDF publications, and spreadsheet models.
- **Dynamic Research Roadmap Checklist:** Interactive task tracker monitoring analytical progress and guiding users through the report life cycle.

---

## 🛠️ Technology Stack & Core Infrastructure

- **Frontend Core:** React 18+ (bundled cleanly using Vite for quick assets resolution)
- **Programming Language:** TypeScript (statically typed for type-safety and maintenance)
- **Styling Architecture:** Tailwind CSS (utility-first, responsive grid execution, custom color palettes)
- **Platform Server:** Node.js + Express (serving API proxies, managing custom generation payloads, and serving build outputs)
- **Icon Ecosystem:** Lucide Icons (lightweight crisp SVG vector vectors)

---

## 📁 Project Structure

```text
├── src/
│   ├── components/
│   │   └── ReportViewer.tsx    # Multi-page interactive document engine & SVG charting
│   ├── types.ts                # Strict TypeScript structural interface definitions
│   ├── data.ts                 # Analytical preset topics and pre-structured models
│   ├── App.tsx                 # Core UI dashboard, checklist logic & simulated uploads
│   ├── main.tsx                # Client application root hook
│   └── index.css               # Tailwind CSS integration & font families configuration
├── server.ts                   # Backend Express server & API research pipeline
├── package.json                # Project dependencies and script declarations
└── vite.config.ts              # Bundler configuration file
```

---

## 💻 Getting Started (Local Development)

### Prerequisites
Make sure you have Node.js (version 18 or above) and npm configured.

### 1. Repository Setup & Installations
Install all the pre-configured modules and dependencies:
```bash
npm install
```

### 2. Set Up Environment Variables
Create a `.env` file in your root folder and include your keys and URLs:
```env
API_KEY="YOUR_API_KEY_HERE"
APP_URL="http://localhost:3000"
```

### 3. Run Development Server
Run the full-stack development server with automated TypeScript compilation monitoring:
```bash
npm run dev
```
Open your browser to `http://localhost:3000` to interact with the dashboard.

### 4. Build & Production Deployment
Compile the frontend static files and bundle the client-server Node.js execution file into CJS:
```bash
npm run build
npm run start
```

---

## 📜 Academic Compliance & Social Sharing

This analysis platform has been configured to optimize reports created in alignment with social outreach objectives. When submitting or publicizing compiled reports online:
1. Ensure you utilize the **Social Share Clipboard Kit** to copy the pre-compiled post.
2. Tag the target partners and foundations appropriately to promote community literacy, non-profit volunteerism, and data transparency.
