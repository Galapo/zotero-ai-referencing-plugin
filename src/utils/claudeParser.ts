export interface ClaudeMessage {
  role: "user";
  content: string;
}

export interface ParsedClaudeConversation {
  title: string;
  messages: ClaudeMessage[];
  latestUserPrompt: string | null;
}

export function parseClaudeHTML(html: string): ParsedClaudeConversation {
  const parser = new DOMParser();

  const doc = parser.parseFromString(html, "text/html");

  const titleElement = doc.querySelector("title");

  const pageTitle = titleElement?.textContent?.trim() || "Claude Conversation";

  const messages: ClaudeMessage[] = [];

  const promptElements = doc.querySelectorAll('[data-testid="user-message"] p');

  promptElements.forEach((element: Element) => {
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
