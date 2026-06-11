export interface StatIndicator {
  label: string;
  value: string;
  change: string;
  interpretation: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  label: string;
}

export interface ReportSection {
  heading: string;
  content: string[];
  bullets: string[];
}

export interface StrategicRecommendation {
  title: string;
  description: string;
  impact: string;
}

export interface AcademicSource {
  title: string;
  type: string;
  urlDescription: string;
}

export interface ReportData {
  title: string;
  subtitle: string;
  author: string;
  date: string;
  abstract: string;
  problemStatement: string;
  statistics: StatIndicator[];
  chartData: ChartDataPoint[];
  sections: ReportSection[];
  strategicRecommendations: StrategicRecommendation[];
  sources: AcademicSource[];
  linkedinPostDraft: string;
}

export interface PresetTopic {
  id: string;
  title: string;
  focusArea: string;
  category: "NGOs" | "Volunteering" | "Fundraising" | "Education" | "Social Impact";
  shortDesc: string;
}

export interface TaskChecklistItem {
  id: string;
  label: string;
  description: string;
  isCompleted: boolean;
}
