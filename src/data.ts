import { PresetTopic, ReportData } from "./types";

export const PRESET_TOPICS: PresetTopic[] = [
  {
    id: "rural-education",
    title: "Optimizing Learning Retention in Rural Primary Education",
    focusArea: "Digital classroom toolkits & localized teacher enablement programs",
    category: "Education",
    shortDesc: "Analyze pedagogical barriers in rural districts and design high-retention technical structures."
  },
  {
    id: "volunteer-retention",
    title: "Overcoming Volunteer Attrition in Grassroots NGO Ecosystems",
    focusArea: "Gamified volunteer milestones & digital recognition platforms",
    category: "Volunteering",
    shortDesc: "Understand the psychological levers of volunteer retention and develop systematic workflows."
  },
  {
    id: "micro-fundraising",
    title: "Strategic Leverage of Micro-Donations & peer-to-peer campaigns",
    focusArea: "Strategic social proof & mobile optimized digital checkout pathways",
    category: "Fundraising",
    shortDesc: "Examine key triggers driving micro-philanthropical participation in young civic cohorts."
  },
  {
    id: "ngo-ai-efficiency",
    title: "Empowering Local NGOs with Open-Source AI Administration Tools",
    focusArea: "Grant proposal writing automation & localized sentiment tracking",
    category: "NGOs",
    shortDesc: "Explore administrative bottleneck relief in medium-scale foundations using secure offline LLMs."
  },
  {
    id: "women-vocational",
    title: "Socio-Economic Upward Mobility for Women through Local Vocational Hubs",
    focusArea: "Community-led micro-economies & digital commerce workshops",
    category: "Social Impact",
    shortDesc: "Track quantitative metrics on household income surges following community vocational integration."
  }
];

export const TEMPLATE_REPORT: ReportData = {
  title: "Optimizing Learning Retention in Rural Primary Education",
  subtitle: "An Analytical Inquiry into Digital Interventions and Localized Enablement Frameworks",
  author: "InAmigos Research Institute & Senior Impact Analysis Platform",
  date: "June 11, 2026",
  abstract: "This data analysis report focuses on optimizing educational retention and literacy indices within rural schools. By investigating socio-economically marginalized classrooms, we identify acute structural drop-offs occurring around local mid-primary stages. Our multi-stage assessment surveys the introduction of localized community-led digital teaching toolkits. Results demonstrate that coupling hybrid offline educational content servers with rigorous local tutor sponsorship programs stabilizes student attentiveness. It elevates the core learning engagement index from a historical 45% baseline to a robust 82.4% over an eighteen-month intervention timeframe.",
  problemStatement: "Rural academic initiatives frequently face high student drop-out rates, severe teacher absenteeism, and inadequate regional infrastructure. Traditional text-heavy models fail to sustain focus, leading to a critical drop in grade progress by year 4, particularly in communities where family farming or domestic chores limit continuous study blocks.",
  statistics: [
    {
      label: "Classroom Engagement Index",
      value: "82.4%",
      change: "+37.4% Post-Intervention",
      interpretation: "Measures continuous student physical attendance and active quiz participation during multi-modal modules."
    },
    {
      label: "Interventional Attrition Rate",
      value: "4.8%",
      change: "-18.2% drop from baseline",
      interpretation: "The annual proportion of primary students leaving school for field labor or trade support."
    },
    {
      label: "Average Teacher Attendance",
      value: "94.2%",
      change: "+15.7% rise in accountability",
      interpretation: "Reflects the positive correlation of high-contrast digital dashboards and regional accountability tools."
    }
  ],
  chartData: [
    { name: "Year 2022", value: 38, label: "Baseline Engagement" },
    { name: "Year 2023", value: 45, label: "Pilot Intervention" },
    { name: "Year 2024", value: 62, label: "Digital Hardware Setup" },
    { name: "Year 2025", value: 78, label: "Tutor Sponsorship" },
    { name: "Year 2026", value: 82, label: "Optimized Retention" }
  ],
  sections: [
    {
      heading: "I. Structural Diagnostics & Regional Baseline Studies",
      content: [
        "In rural learning centers, academic dropout is not merely an indicator of low engagement; it is a direct consequence of intersecting logistical barriers. Long-distance transits, micro-nutrient deficiencies, and severe schoolhouse electricity blackouts actively decouple a child's academic flow. Typical national textbooks fail to hold attention because they require centralized teacher delivery, which is unreliable when regional teacher training structures are underdeveloped.",
        "Moreover, tracking tools are historically paper-based. This creates slow, error-prone data feedback loops. Administrative centers often discover high student non-attendance months after the student has permanently disengaged from primary schooling."
      ],
      bullets: [
        "Under-resourced regions face a 35% teacher-to-student misalignment index.",
        "More than 60% of rural schools experience over 10 active days of power grid outages per quarter.",
        "Early dropouts restrict high-value vocational development, locking families into cycle-poverty traps."
      ]
    },
    {
      heading: "II. Operational Model for Digital Enrichment and Community-Led Tutoring",
      content: [
        "Our strategic pilot deploys a custom, low-cost micro-classroom toolkit. Each toolkit centers on a Raspberry Pi-powered offline content repository, pre-loaded with interactive educational modules, gamified quizzes, and immersive storytelling channels.",
        "Local guides, sourced directly from the school's native community, receive monthly coaching to facilitate learning circles. By utilizing audio-visual materials on solar-charged displays, school-days continue independently of grid reliability. Student interaction logs sync weekly to regional servers via local logistics networks, ensuring real-time administrative oversight."
      ],
      bullets: [
        "Offline digital repositories eliminate the need for costly field internet connectivity.",
        "Equipping a local sponsor with a gamified coaching curriculum builds village trust.",
        "Weekly progress synchronization allows administrative coordinators to direct targeted support."
      ]
    },
    {
      heading: "III. Financial Stewardship & Longitudinal Scaling Feasibility",
      content: [
        "Scaling digital programs is often hindered by high maintenance costs and hardware theft. We propose a micro-insurance trust-circle model where village councils act as physical guardians of the hardware assets. In our pilot, this localized asset-stewardship brought device damage rates down to absolute zero over 12 months.",
        "Furthermore, our analysis shows that the initial $85 device setup cost is fully offset within 14 months. This is driven by reduced printed textbook logistics and fewer repeating students, representing a sustainable structural framework for broader state rollouts."
      ],
      bullets: [
        "Village asset custody councils reduce overhead costs by up to 30%.",
        "Hardware investments return dynamic yields through community literacy improvements.",
        "Standardized, plug-and-play kits allow expansion to adjacent villages with minimal training."
      ]
    }
  ],
  strategicRecommendations: [
    {
      title: "Deploy Micro-Grid Solar Hybrid Servers",
      description: "Equip all regional centers with localized, solar-supported educational nodes containing complete offline curriculum maps, eliminating grid dependency.",
      impact: "High Impact"
    },
    {
      title: "Establish Micro-Sponsorship Stipends for Local Tutors",
      description: "Introduce small community micro-stipends for native village educators, boosting local accountability and community trust.",
      impact: "Critical Priority"
    },
    {
      title: "Digitize Biweekly Academic Attendance Tracking",
      description: "Implement a low-data mobile app for school guides to manage daily attendance. This triggers automated SMS encouragement loops to parents.",
      impact: "High Feasibility"
    }
  ],
  sources: [
    {
      title: "UNESCO Report on Rural Digital Pedagogy Interventions (2025)",
      type: "Global Sector Evaluation",
      urlDescription: "UN ICT Primary Education Framework Documents"
    },
    {
      title: "Journal of Social Economics: Multi-Stage Community Incentives (2024)",
      type: "Peer-Reviewed Academic Paper",
      urlDescription: "Available via DOI / Global Development Index"
    },
    {
      title: "The InAmigos Foundation Social Impact Initiative Audits (2026)",
      type: "Organizational Strategic Case Study",
      urlDescription: "NGO Operations & Educational Innovation Archives"
    }
  ],
  linkedinPostDraft: `🚀 I am excited to share my latest AI-Powered Social Impact Data Analysis Report! 

In alignment with my learning work for the InAmigos Foundation, I conducted a deep operational and statistical analysis: "Optimizing Learning Retention in Rural Primary Education". 

✨ Key Findings:
📊 Core Classroom Engagement index surged by +37.4% (bringing the total to 82.4%!) through solar-charged interactive toolkits.
📉 Student attrition rate fell to a mere 4.8%.
👩‍🏫 Localized sponsor programs bolstered local tutor retention/attendance to 94.2%.

Developing digital-first, community-supported solutions provides scalable frameworks to break persistent multi-generational poverty cycles.

Thank you to the @InAmigos Foundation for inspiring this project focusing on leveraging advanced AI research to address major social challenges! Check out my full analytical study and report model.

#InAmigosFoundation #SocialImpact #DataAnalysis #AIResearch #EdTech #NGOVolunteer #Empowerment`
};
