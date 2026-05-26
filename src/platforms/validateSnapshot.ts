export interface SnapshotValidationResult {
  valid: boolean;

  snapshotURL: string | null;
}

export function validateSnapshot(
  html: string,
  extractedURL: string | null,
): SnapshotValidationResult {
  const snapshotURL = extractSnapshotURL(html);

  // Could not determine
  // snapshot URL
  if (!snapshotURL) {
    return {
      valid: true,
      snapshotURL: null,
    };
  }

  // Ignore generic ChatGPT
  // homepage snapshots
  if (snapshotURL === "https://chatgpt.com/") {
    return {
      valid: false,
      snapshotURL,
    };
  }

  // Missing extracted URL
  if (!extractedURL) {
    return {
      valid: false,
      snapshotURL,
    };
  }

  return {
    valid: normalizeURL(snapshotURL) === normalizeURL(extractedURL),

    snapshotURL,
  };
}

function extractSnapshotURL(html: string): string | null {
  const match = html.match(/url:\s*(https:\/\/[^\s]+)/i);

  return match ? match[1].trim() : null;
}

function normalizeURL(url: string): string {
  return url.replace(/\/$/, "").trim();
}
