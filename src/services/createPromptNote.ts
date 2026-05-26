export async function createPromptNote(
  parentItem: Zotero.Item,
  prompts: string[],
) {
  if (prompts.length === 0) {
    return;
  }

  const note = await getOrCreatePromptNote(parentItem);

  const noteContent = [
    "<h1>Prompts</h1>",
    "<ul>",
    ...prompts.map((prompt) => `<li>${escapeHTML(prompt)}</li>`),
    "</ul>",
  ].join("");

  note.setNote(noteContent);

  await note.saveTx();
}

async function getOrCreatePromptNote(
  parentItem: Zotero.Item,
): Promise<Zotero.Item> {
  const childNotes = parentItem.getNotes();

  for (const noteID of childNotes) {
    const note = Zotero.Items.get(noteID);

    if (!note) {
      continue;
    }

    const noteText = note.getNote();

    const isPromptNote = noteText.includes("<h1>Prompts</h1>");

    if (isPromptNote) {
      return note;
    }
  }

  const newNote = new Zotero.Item("note");

  newNote.libraryID = parentItem.libraryID;

  newNote.parentID = parentItem.id;

  return newNote;
}

function escapeHTML(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
