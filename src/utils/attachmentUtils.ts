export async function getWorkingAttachment(
  item: Zotero.Item,
  attachment: Zotero.Item,
): Promise<Zotero.Item | null> {
  const contentType = (attachment as any).attachmentContentType || "";

  const filePath = (attachment as any).getFilePath();

  if (!filePath || !contentType.includes("html")) {
    return null;
  }

  return attachment;
}

export function getAttachmentHTML(attachment: Zotero.Item): string | null {
  const filePath = (attachment as any).getFilePath();

  if (!filePath) {
    return null;
  }

  const file = Zotero.File.pathToFile(filePath);

  return (Zotero.File as any).getContents(file);
}

export function getAttachmentModifiedDate(attachment: Zotero.Item): string {
  const filePath = (attachment as any).getFilePath();

  if (!filePath) {
    return "";
  }

  const file = Zotero.File.pathToFile(filePath);

  return file.lastModifiedTime
    ? new Date(file.lastModifiedTime).toISOString().split("T")[0]
    : "";
}
