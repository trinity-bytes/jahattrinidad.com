/** The mono line above a project's title, e.g. "University SaaS · Team of 5 · 2026". */
interface ProjectMetaData {
  kind?: string;
  team?: { size: number; solo: boolean };
  timeframe?: string;
}
interface ProjectMetaLabels {
  solo: string;
  teamOf: (size: number) => string;
}

export function projectMeta({ kind, team, timeframe }: ProjectMetaData, labels: ProjectMetaLabels): string | undefined {
  const parts = [kind, team && (team.solo ? labels.solo : labels.teamOf(team.size)), timeframe];
  // The dot stays with the text before it when the line wraps.
  return parts.filter(Boolean).join('\u00a0· ') || undefined;
}
