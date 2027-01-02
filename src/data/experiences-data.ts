export interface ExperienceType {
  id: number;
  title: string;
  description?: string;
  company: string;
  /** Optional date range label shown on the right side of the timeline card. */
  period?: string;
}

/**
 * Placeholder work experience entries rendered on the Experiences timeline.
 * Replace with real roles, companies, periods, and impact summaries.
 */
export const experienceData: ExperienceType[] = [
  {
    id: 1,
    title: `Welfare Section head (Kasi Kesejahteraan)`,
    company: "village Government",
    period: "Dec 2020 - Feb 2026",
  },
];
