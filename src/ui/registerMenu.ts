import { processCollection } from "../services/processCollection";

import { processAIHTMLAttachment } from "../platforms/processAIHTMLAttachment";

const ICON_URL = "chrome://aireferencing/content/icons/favicon@0.5x.png";

export function registerMenu(win: _ZoteroTypes.MainWindow) {
  registerCollectionMenu(win);

  registerItemMenu(win);
}

function registerCollectionMenu(win: _ZoteroTypes.MainWindow) {
  const doc = win.document;

  const collectionMenu = doc.getElementById("zotero-collectionmenu");

  if (!collectionMenu) {
    return;
  }

  const existing = doc.getElementById("zotero-ai-referencing-collection-menu");

  if (existing) {
    return;
  }

  const menuItem = doc.createXULElement("menuitem");

  menuItem.id = "zotero-ai-referencing-collection-menu";

  menuItem.setAttribute("label", "Process AI references");

  applyMenuIcon(menuItem);

  menuItem.addEventListener("command", async () => {
    await processSelectedCollection(win);
  });

  collectionMenu.appendChild(menuItem);
}

function registerItemMenu(win: _ZoteroTypes.MainWindow) {
  const doc = win.document;

  const itemMenu =
    doc.getElementById("zotero-itemmenu") ||
    doc.getElementById("zotero-item-menu");

  if (!itemMenu) {
    return;
  }

  const existing = doc.getElementById("zotero-ai-referencing-item-menu");

  if (existing) {
    return;
  }

  const menuItem = doc.createXULElement("menuitem");

  menuItem.id = "zotero-ai-referencing-item-menu";

  menuItem.setAttribute("label", "Process AI references");

  applyMenuIcon(menuItem);

  menuItem.addEventListener("command", async () => {
    await processSelectedItems(win);
  });

  itemMenu.appendChild(menuItem);
}

function applyMenuIcon(menuItem: Element) {
  menuItem.classList.add("menuitem-iconic");

  menuItem.setAttribute("image", ICON_URL);

  (menuItem as HTMLElement).style.listStyleImage = `url("${ICON_URL}")`;
}

async function processSelectedCollection(win: _ZoteroTypes.MainWindow) {
  const collection = win.ZoteroPane.getSelectedCollection();

  if (!collection) {
    win.alert("Please select a collection first.");

    return;
  }

  const confirmed = win.confirm(
    [
      "AI Referencing Plugin",
      "",
      `Collection: ${collection.name}`,
      "",
      "This operation may modify Zotero metadata.",
      "",
      "Continue?",
    ].join("\n"),
  );

  if (!confirmed) {
    return;
  }

  const progress = new Zotero.ProgressWindow();

  progress.changeHeadline("Processing AI references");

  progress.addDescription("Processing collection...");

  progress.show();

  try {
    const result = await processCollection(collection);

    progress.close();

    const summary = [
      "AI processing complete",
      "",
      `Processed: ${result.processedItems}`,
      `Skipped: ${result.skippedItems}`,
    ];

    if (result.skippedAIItems.length) {
      summary.push(
        "",
        "Skipped AI items:",
        "",
        ...result.skippedAIItems.map((item) =>
          [`• ${item.title}`, `  Reason: ${item.reason}`].join("\n"),
        ),
      );
    }

    win.alert(summary.join("\n"));
  } catch (error) {
    progress.close();

    Zotero.logError(error instanceof Error ? error : new Error(String(error)));

    win.alert("An error occurred while processing the collection.");
  }
}

async function processSelectedItems(win: _ZoteroTypes.MainWindow) {
  const items = win.ZoteroPane.getSelectedItems();

  if (!items.length) {
    win.alert("Please select at least one item.");

    return;
  }

  const confirmed = win.confirm(
    [
      "AI Referencing Plugin",
      "",
      `Selected items: ${items.length}`,
      "",
      "This operation may modify Zotero metadata.",
      "",
      "Continue?",
    ].join("\n"),
  );

  if (!confirmed) {
    return;
  }

  const progress = new Zotero.ProgressWindow();

  progress.changeHeadline("Processing AI references");

  progress.addDescription("Processing AI references...");

  progress.show();

  let processed = 0;

  let skipped = 0;

  const skippedAIItems: Array<{
    title: string;
    reason: string;
  }> = [];

  try {
    for (const item of items) {
      const attachmentIDs = item.getAttachments();

      for (const attachmentID of attachmentIDs) {
        const attachment = Zotero.Items.get(attachmentID);

        if (!attachment) {
          skipped++;

          continue;
        }

        const result = await processAIHTMLAttachment(item, attachment);

        if (result.processed) {
          processed++;
        } else {
          const isIgnored = result.reason === "Not AI content";

          if (isIgnored) {
            continue;
          }

          skipped++;

          if (result.reason && result.reason !== "Not AI content") {
            skippedAIItems.push({
              title: String(item.getField("title")) || "Untitled item",

              reason: result.reason,
            });
          }
        }
      }
    }

    progress.close();

    const summary = [
      "AI processing complete",
      "",
      `Processed: ${processed}`,
      `Skipped: ${skipped}`,
    ];

    if (skippedAIItems.length) {
      summary.push(
        "",
        "Skipped AI items:",
        "",
        ...skippedAIItems.map((item) =>
          [`• ${item.title}`, `  Reason: ${item.reason}`].join("\n"),
        ),
      );
    }

    win.alert(summary.join("\n"));
  } catch (error) {
    progress.close();

    Zotero.logError(error instanceof Error ? error : new Error(String(error)));

    win.alert("An error occurred while processing the selected items.");
  }
}
