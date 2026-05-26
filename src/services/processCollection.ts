import { processAIHTMLAttachment } from "../platforms/processAIHTMLAttachment";

export interface ProcessCollectionResult {
  processedItems: number;

  skippedItems: number;

  skippedAIItems: Array<{
    title: string;
    reason: string;
  }>;
}

export async function processCollection(
  collection: Zotero.Collection,
): Promise<ProcessCollectionResult> {
  const items = collection.getChildItems();

  let processedItems = 0;

  let skippedItems = 0;

  const skippedAIItems: Array<{
    title: string;
    reason: string;
  }> = [];

  for (const item of items) {
    const attachmentIDs = item.getAttachments();

    for (const attachmentID of attachmentIDs) {
      const attachment = Zotero.Items.get(attachmentID);

      if (!attachment) {
        skippedItems++;

        continue;
      }

      const result = await processAIHTMLAttachment(item, attachment);

      if (result.processed) {
        processedItems++;
      } else {
        const isIgnored = result.reason === "Not AI content";

        if (isIgnored) {
          continue;
        }

        skippedItems++;

        if (result.reason && result.reason !== "Not AI content") {
          skippedAIItems.push({
            title: String(item.getField("title")) || "Untitled item",

            reason: result.reason,
          });
        }
      }
    }
  }

  return {
    processedItems,
    skippedItems,
    skippedAIItems,
  };
}
