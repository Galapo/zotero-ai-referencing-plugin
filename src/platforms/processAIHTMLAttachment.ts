import { detectAIPlatform } from "./detectAIPlatform";

import { extractSnapshotMetadata } from "./extractSnapshotMetadata";

import { parseAIConversation } from "../utils/parseAIConversation";

import {
  getWorkingAttachment,
  getAttachmentHTML,
  getAttachmentModifiedDate,
} from "../utils/attachmentUtils";

import { updateZoteroItem } from "../metadata/updateZoteroItem";

import { createPromptNote } from "../services/createPromptNote";

import { getPreferences } from "../ui/preferences";

import { createMismatchWarningNote } from "../services/createMismatchWarningNote";

const MAX_HTML_SIZE = 50_000_000;

const GENERIC_CHATGPT_URL = "https://chatgpt.com/";

enum ProcessReason {
  ProcessingError = "Processing error",

  InvalidAttachment = "Invalid attachment",

  InvalidHTML = "Invalid HTML",

  HTMLTooLarge = "HTML too large",

  NotAIContent = "Not AI content",

  ParseFailed = "Parse failed",

  MissingSnapshotURL = "Missing snapshot URL",

  SnapshotMismatch = "Snapshot mismatch",
}

export interface ProcessAIHTMLAttachmentResult {
  processed: boolean;

  reason?: string;
}

export async function processAIHTMLAttachment(
  item: Zotero.Item,
  attachment: Zotero.Item,
): Promise<ProcessAIHTMLAttachmentResult> {
  try {
    return await safelyProcessAttachment(item, attachment);
  } catch (error) {
    Zotero.logError(error instanceof Error ? error : new Error(String(error)));

    return failure(ProcessReason.ProcessingError);
  }
}

async function safelyProcessAttachment(
  item: Zotero.Item,
  attachment: Zotero.Item,
): Promise<ProcessAIHTMLAttachmentResult> {
  const preferences = getPreferences();

  const workingAttachment = await getWorkingAttachment(item, attachment);

  if (!workingAttachment) {
    return failure(ProcessReason.InvalidAttachment);
  }

  const html = getAttachmentHTML(workingAttachment);

  const htmlValidation = validateHTML(html);

  if (htmlValidation) {
    return htmlValidation;
  }

  // html guaranteed valid
  const safeHTML = html as string;

  const detectedPlatform = detectAIPlatform(safeHTML);

  if (!detectedPlatform) {
    return failure(ProcessReason.NotAIContent);
  }

  const parsed = parseAIConversation(safeHTML, detectedPlatform.platform);

  if (!parsed) {
    return failure(ProcessReason.ParseFailed);
  }

  const snapshotMetadata = extractSnapshotMetadata(safeHTML);

  const snapshotURL = normalizeURL(snapshotMetadata.url);

  if (!snapshotURL) {
    return failure(ProcessReason.MissingSnapshotURL);
  }

  const itemURL = normalizeURL(String(item.getField("url")));

  const hasMismatch = shouldBlockSnapshotMismatch(
    detectedPlatform.platform,
    itemURL,
    snapshotURL,
  );

  if (hasMismatch) {
    await createMismatchWarningNote(item, itemURL, snapshotURL);

    Zotero.logError(
      new Error(
        `Snapshot mismatch detected. Item URL: ${itemURL} | Snapshot URL: ${snapshotURL}`,
      ),
    );

    return failure(ProcessReason.SnapshotMismatch);
  }

  const savedDate =
    snapshotMetadata.savedDate || getAttachmentModifiedDate(workingAttachment);

  await updateZoteroItem({
    item,

    metadata: {
      ...detectedPlatform,

      title: parsed.title || "AI Conversation",

      url: snapshotURL,

      date: savedDate,

      accessDate: savedDate,
    },
  });

  if (preferences.createPromptNotes) {
    const userPrompts = extractUserPrompts(parsed.messages);

    await createPromptNote(item, userPrompts);
  }

  return {
    processed: true,
  };
}

function validateHTML(
  html: string | null,
): ProcessAIHTMLAttachmentResult | null {
  if (!html) {
    return failure(ProcessReason.InvalidHTML);
  }

  if (html.length > MAX_HTML_SIZE) {
    Zotero.logError(new Error("HTML snapshot too large to process."));

    return failure(ProcessReason.HTMLTooLarge);
  }

  return null;
}

function shouldBlockSnapshotMismatch(
  platform: string,
  itemURL: string,
  snapshotURL: string,
): boolean {
  if (!itemURL || !snapshotURL) {
    return false;
  }

  // Allow ChatGPT
  // homepage repair
  if (platform === "ChatGPT" && itemURL === normalizeURL(GENERIC_CHATGPT_URL)) {
    return false;
  }

  return itemURL !== snapshotURL;
}

function extractUserPrompts(
  messages: Array<{
    role: string;
    content: string;
  }>,
): string[] {
  return messages.filter((m) => m.role === "user").map((m) => m.content);
}

function normalizeURL(url?: string | null): string {
  return String(url || "")
    .trim()
    .replace(/\/$/, "")
    .toLowerCase();
}

function failure(reason: ProcessReason): ProcessAIHTMLAttachmentResult {
  return {
    processed: false,
    reason,
  };
}
