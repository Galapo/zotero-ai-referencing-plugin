export interface GeminiMessage {
  role: "user";
  content: string;
}

export interface ParsedGeminiConversation {
  title: string;
  messages: GeminiMessage[];
  latestUserPrompt: string | null;
}

export function parseGeminiHTML(html: string): ParsedGeminiConversation {
  const parser = new DOMParser();

  const doc = parser.parseFromString(html, "text/html");

  const titleElement = doc.querySelector("title");

  const pageTitle = titleElement?.textContent?.trim() || "Gemini Conversation";

  const messages: GeminiMessage[] = [];

  const queryElements = doc.querySelectorAll(
    "user-query-content p.query-text-line",
  );

  queryElements.forEach((element: Element) => {
    const content = normalizeWhitespace(element.textContent || "");

    if (content) {
      messages.push({
        role: "user",
        content,
      });
    }
  });

  const latestUserPrompt = messages.length
    ? messages[messages.length - 1].content
    : null;

  return {
    title: pageTitle,
    messages,
    latestUserPrompt,
  };
}

function normalizeWhitespace(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}
