export interface SnapshotMetadata {
  url: string | null;

  savedDate: string | null;
}

export function extractSnapshotMetadata(html: string): SnapshotMetadata {
  return {
    url: extractSnapshotURL(html),

    savedDate: extractSnapshotDate(html),
  };
}

function extractSnapshotURL(html: string): string | null {
  const match = html.match(/url:\s*(https:\/\/[^\s]+)/i);

  return match ? match[1].trim() : null;
}

function extractSnapshotDate(html: string): string | null {
  const match = html.match(/saved date:\s*(.+)/i);

  if (!match) {
    return null;
  }

  const parsedDate = new Date(match[1]);

  if (Number.isNaN(parsedDate.getTime())) {
    return null;
  }

  return parsedDate.toISOString().split("T")[0];
}
