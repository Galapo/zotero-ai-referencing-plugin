import { getPreferences } from "../ui/preferences";

export interface AIItemMetadata {
  author: string;

  seriesTitle: string;

  title: string;

  url: string;

  date: string;

  accessDate?: string;
}

export interface UpdateZoteroItemInput {
  item: Zotero.Item;

  metadata: AIItemMetadata;
}

export async function updateZoteroItem(input: UpdateZoteroItemInput) {
  const { item, metadata } = input;

  const preferences = getPreferences();

  if (preferences.replaceItemType) {
    const itemTypeID = Zotero.ItemTypes.getID("computerProgram");

    if (itemTypeID !== false) {
      item.setType(itemTypeID);

      await item.saveTx();
    }
  }

  if (preferences.replaceTitle) {
    item.setField("title", metadata.title);
  }

  if (preferences.replaceSeriesTitle) {
    item.setField("seriesTitle", metadata.seriesTitle);
  }

  const existingURL = String(item.getField("url")).trim();

  const shouldReplaceURL = !existingURL || isGenericAIURL(existingURL);

  if (preferences.replaceURL && metadata.url && shouldReplaceURL) {
    item.setField("url", metadata.url);
  }

  if (preferences.replaceDate) {
    item.setField("date", metadata.date);
  }

  // Only add access date
  // if missing
  const existingAccessDate = item.getField("accessDate");

  if (metadata.accessDate && !existingAccessDate) {
    item.setField("accessDate", metadata.accessDate);
  }

  if (preferences.replaceAuthor) {
    item.setCreators([
      {
        creatorType: "author",
        name: metadata.author,
      },
    ]);
  }

  await item.saveTx();
}

function isGenericAIURL(url: string): boolean {
  return [
    "https://chatgpt.com/",
    "https://gemini.google.com/",
    "https://claude.ai/",
  ].includes(url);
}
