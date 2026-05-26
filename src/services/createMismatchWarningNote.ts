export async function createMismatchWarningNote(
  item: Zotero.Item,
  itemURL: string,
  snapshotURL: string,
) {
  const existingNotes = item.getNotes();

  for (const noteID of existingNotes) {
    const existingNote = Zotero.Items.get(noteID);

    if (!existingNote) {
      continue;
    }

    const noteText = existingNote.getNote();

    if (noteText.includes("Snapshot mismatch detected")) {
      return;
    }
  }

  const note = new Zotero.Item("note");

  note.parentID = item.id;

  note.setNote(`
    <h2>Snapshot mismatch detected</h2>

    <p>
      The saved snapshot does not match the Zotero item URL.
    </p>

    <p>
      <strong>Item URL</strong><br>
      <a href="${escapeHTML(itemURL)}">
        ${escapeHTML(itemURL)}
      </a>
    </p>

    <p>
      <strong>Snapshot URL</strong><br>
      <a href="${escapeHTML(snapshotURL)}">
        ${escapeHTML(snapshotURL)}
      </a>
    </p>

    <h3>How to fix</h3>

    <ul>
      <li>
        Open the correct conversation
      </li>

      <li>
        Reload the browser tab
      </li>

      <li>
        Wait 1-2 seconds
      </li>

      <li>
        Save again using Zotero Connector
      </li>

      <li>
        Run the plugin again
      </li>
    </ul>

    <p>
      AI platforms use dynamic page navigation which can cause stale snapshots.
    </p>
  `);

  await note.saveTx();
}

function escapeHTML(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
