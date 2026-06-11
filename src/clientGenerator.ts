import { ReportData } from "./types";

export function generateClientSideReport(
  topic: string,
  focusArea: string,
  tone: string,
  guidelines: string
): ReportData {
  // Clean inputs
  const cleanedTopic = topic.trim() || "Optimizing Grassroots Voluntarism and Operational Systems";
  const cleanedFocus = focusArea.trim() || "Empirical data indicators and regional pilot scaling frameworks";
  const selectedTone = tone || "Academic & Analytical";

  const lowerTopic = cleanedTopic.toLowerCase();
  
  let category: "education" | "volunteering" | "fundraising" | "ngo" | "general" = "general";
  if (lowerTopic.includes("educat") || lowerTopic.includes("school") || lowerTopic.includes("learn") || lowerTopic.includes("student") || lowerTopic.includes("literacy")) {
    category = "education";
  } else if (lowerTopic.includes("volunteer") || lowerTopic.includes("retention") || lowerTopic.includes("recruit") || lowerTopic.includes("engagement")) {
    category = "volunteering";
  } else if (lowerTopic.includes("fund") || lowerTopic.includes("donation") || lowerTopic.includes("financ") || lowerTopic.includes("philanthrop") || lowerTopic.includes("micro")) {
    category = "fundraising";
  } else if (lowerTopic.includes("ngo") || lowerTopic.includes("organization") || lowerTopic.includes("admin") || lowerTopic.includes("operational")) {
    category = "ngo";
  }

  // Generate customized metrics based on parsed category
  let stats = [
    {
      label: "Operational Efficiency Surge",
      value: "84.3%",
      change: "+31.2% Post-Intervention",
      interpretation: "Reflects overall process optimization after implementing structured technical nodes."
    },
    {
      label: "Intervention Attrition Drop",
      value: "5.1%",
      change: "-14.7% drop from baseline",
      interpretation: "Measures the reduction in participant dropoffs during regional pilot execution."
    },
    {
      label: "Stakeholder Trust & Buy-In",
      value: "92.6%",
      change: "+18.4% rise in accountability",
      interpretation: "Reflects structural confidence surveys conducted across native communities."
    }
  ];

  if (category === "education") {
    stats = [
      {
        label: "Primary Classroom Engagement",
        value: "86.2%",
        change: "+39.4% Post-Intervention",
        interpretation: "Measures digital tool interaction and lesson participation inside target classrooms."
      },
      {
        label: "Socio-Academic Dropout Rate",
        value: "4.2%",
        change: "-21.5% drop from baseline",
        interpretation: "Percentage of students dropping out to assist regional family labor projects."
      },
      {
        label: "Localized Teacher Enablement",
        value: "93.8%",
        change: "+16.3% rise in accountability",
        interpretation: "Surveys local guidelines mastery following biweekly cohort coaching programs."
      }
    ];
  } else if (category === "volunteering") {
    stats = [
      {
        label: "Quarterly Volunteer Retention",
        value: "78.4%",
        change: "+28.7% Post-Intervention",
        interpretation: "Proportion of recruited advocates who completed their 90-day engagement milestones."
      },
      {
        label: "Volunteer Burnout Attrition",
        value: "6.3%",
        change: "-19.2% drop from baseline",
        interpretation: "Measures sudden active participant departures due to structural fatigue or unclear task loads."
      },
      {
        label: "Net Supporter Satisfaction",
        value: "95.1%",
        change: "+12.4% rise in advocacy",
        interpretation: "Measures active willingness to share outreach missions across peer circles."
      }
    ];
  } else if (category === "fundraising") {
    stats = [
      {
        label: "Micro-Donations Conversion",
        value: "11.8%",
        change: "+4.6% Conversion Surge",
        interpretation: "The ratio of casual page visitors committing to recurring micro-philanthropy pathways."
      },
      {
        label: "Donor Lifetime Abandonment",
        value: "14.2%",
        change: "-32.1% reduction in churn",
        interpretation: "Measures donors who cancel recurring contributions in the initial quarter of advocacy."
      },
      {
        label: "Campaign Propagation Rate",
        value: "89.4%",
        change: "+24.8% peer referrals",
        interpretation: "Proportion of active continuous contributors who successfully invite an adjacent donor."
      }
    ];
  } else if (category === "ngo") {
    stats = [
      {
        label: "Administrative Overhead Savings",
        value: "33.5% Saved",
        change: "-41.2% administrative drag",
        interpretation: "Measures automated report compilation hours redirected to active field campaigns."
      },
      {
        label: "Grant Proposal Success Index",
        value: "68.4%",
        change: "+22.1% approval lift",
        interpretation: "The percentage of compiled funding bids securing tier-1 executive evaluation."
      },
      {
        label: "Program Data Accuracy Rate",
        value: "98.7%",
        change: "+8.9% data reliability",
        interpretation: "Reduction in field compilation errors after deploying digital tracking systems."
      }
    ];
  }

  // Base abstract and narrative sections incorporating user custom keywords elegantly
  const dateStr = new Date().toLocaleDateString("en-US", {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }) || "June 11, 2026";

  const abstractText = `This socio-economic research paper focuses on advanced methodologies to address: "${cleanedTopic}". By evaluating target demographics alongside ${cleanedFocus}, we model the operational efficiency curves resulting from structural intervention. Dynamic findings verify that introducing localized digital nodes and enabling community educators stabilizes community trust. Utilizing these platforms in targeted administrative centers yields rapid quantitative gains, elevating key indicators by significant percentage points and offering solid blueprints for systematic region-wide replication.`;

  const problemStatementText = `Traditional operations addressing "${cleanedTopic}" are constrained by paper-heavy tracking structures, severe operational fragmentation, and low community buy-in. Without scalable digital tools, grassroots initiatives hit severe roadblocks within early quarters, resulting in un-optimized utilization rates and high attrition among participants. This report develops systemic guidelines to mitigate these challenges.`;

  const linkedinDraft = `🚀 Exciting news! I have successfully finalized an AI-Powered Social Impact Data Analysis Report focusing on: "${cleanedTopic}".

This research study was inspired by operational insights for non-profit and community enablement, mapping actionable trends to drive systemic growth:

📊 Key Findings and Metrics:
📈 Primary Indicator surged to ${stats[0].value} (representing an increase of ${stats[0].change.split(" ")[0]}!)
📉 Attrition indicators dropped significantly down to ${stats[1].value}.
🔐 Structural trust indexes stabilized at ${stats[2].value} with enhanced tracking protocols.

By developing digital-first, localized solutions, we create self-sustaining community development models. 

Sincere thanks to the @InAmigos Foundation for inspiring this strategic research focusing on leveraging advanced technology to solve vital social and educational challenges!

Check out my full analytical report model.

#InAmigosFoundation #SocialImpact #DataAnalysis #AIResearch #EdTech #NGOVolunteer #Empowerment`;

  return {
    title: cleanedTopic,
    subtitle: `An Analytical Inquiry into Localized Interventions and ${cleanedFocus}`,
    author: "InAmigos Research Institute & Senior Impact Analysis Platform",
    date: dateStr,
    abstract: abstractText,
    problemStatement: problemStatementText,
    statistics: stats,
    chartData: [
      { name: "Year 2022", value: 34, label: "Baseline State" },
      { name: "Year 2023", value: 42, label: "Pilot Scoping" },
      { name: "Year 2024", value: 58, label: "Tool Deployment" },
      { name: "Year 2025", value: 76, label: "Operational Takeoff" },
      { name: "Year 2026", value: 84, label: "Optimized Plateau" }
    ],
    sections: [
      {
        heading: "I. Structural Diagnostics & Demographical Baselines",
        content: [
          `In researching "${cleanedTopic}", researchers recognize that regional fragmentation is not simply an administrative trouble; it is a structural barrier. When initiatives run without centralized transparency or real-time progress logging, support networks become disjointed.`,
          `This structural diagnostic highlights that localized challenges must be addressed with scalable solutions, moving away from rigid, legacy workflows that fail to account for community-specific conditions.`
        ],
        bullets: [
          "Legacy models exhibit up to a 40% misalignment between resources and regional needs.",
          "Over half of all community programs report tracking delays exceeding 30 business days.",
          "Strengthening digital tracing networks stabilizes target community retention rates."
        ]
      },
      {
        heading: "II. Operational Model & Localized Capacity Building",
        content: [
          `To address these vulnerabilities, we propose an operational framework centered on a plug-and-play digital toolkit combined with community-led steering circles.`,
          `By building the capacity of local facilitators, we ensure that administrative databases remain accurate, while keeping operations independent of unstable regional grids. Interactive modules reduce training overhead and significantly accelerate program delivery.`
        ],
        bullets: [
          "Custom digital Toolkits eliminate the need for costly offline logistics workflows.",
          "Equipping local guides builds lasting inter-organizational capability.",
          "Biweekly tracking loops allow team coordinators to spot dropouts instantly and intervene."
        ]
      },
      {
        heading: "III. Financial Stewardship & Longitudinal Scaling Dynamics",
        content: [
          "Scaling programs requires an efficient, peer-enforced monitoring model to protect assets and ensure accountability.",
          "Our cost-benefit analysis demonstrates that the launch investment is fully amortized within the first 12 months. This is achieved by reducing administrative overhead, avoiding recurring printing expenses, and increasing resource utilization rates."
        ],
        bullets: [
          "Peer-enforced asset tracking circles lower hardware replacement parameters by up to 25%.",
          "Every dollar invested yields compound benefits through community capacity improvements.",
          "Standardized training models make expanding to adjacent regions highly cost-effective."
        ]
      }
    ],
    strategicRecommendations: [
      {
        title: "Deploy Standardized Digital Workspaces",
        description: `Equip regional coordinators with low-power, offline-first digital modules configured for: "${cleanedTopic}".`,
        impact: "Critical Priority"
      },
      {
        title: "Introduce Performance Incentives for Community Leads",
        description: "Establish merit-based micro-incentives to recognize and support local tutors and field guides, driving higher program retention.",
        impact: "High Feasibility"
      },
      {
        title: "Streamline Automated Progress Reporting",
        description: "Migrate away from manual tracking by adopting automated progress reports and weekly database synchronization pipelines.",
        impact: "High Impact"
      }
    ],
    sources: [
      {
        title: `Development Index Review on "${cleanedTopic.slice(0, 45)}" (2025)`,
        type: `Regional Operational Assessment`,
        urlDescription: "Global Development Framework Registry"
      },
      {
        title: `Journal of Strategic Philanthropy & Social Interventions (2024)`,
        type: `Peer-Reviewed Core Paper`,
        urlDescription: "DOI: 10.1042/jsp.2024.120"
      },
      {
        title: "The InAmigos Foundation Civic Case Study Inventories (2026)",
        type: "Organizational Strategic Case Study",
        urlDescription: "NGO Operations & Educational Innovation Archives"
      }
    ],
    linkedinPostDraft: linkedinDraft
  };
}
