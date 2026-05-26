export interface ChatGPTMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ParsedChatGPTConversation {
  title: string;
  messages: ChatGPTMessage[];
  latestUserPrompt: string | null;
}

export function parseChatGPTHTML(html: string): ParsedChatGPTConversation {
  const parser = new DOMParser();

  const doc = parser.parseFromString(html, "text/html");

  const titleElement = doc.querySelector("title");

  const pageTitle = titleElement?.textContent?.trim() || "ChatGPT Conversation";

  const messages: ChatGPTMessage[] = [];

  const messageElements = Array.from(
    doc.querySelectorAll("[data-message-author-role]"),
  );

  for (const element of messageElements as Element[]) {
    const role = element.getAttribute("data-message-author-role");

    if (role !== "user" && role !== "assistant") {
      continue;
    }

    const content = extractMessageContent(element);

    if (!content) {
      continue;
    }

    if (isDuplicateMessage(messages, role, content)) {
      continue;
    }

    messages.push({
      role,
      content,
    });
  }

  const latestUserMessage = [...messages]
    .reverse()
    .find((m) => m.role === "user");

  return {
    title: pageTitle,

    latestUserPrompt: latestUserMessage?.content || null,

    messages,
  };
}

function extractMessageContent(element: Element): string {
  const content = element.textContent?.trim() || "";

  return normalizeWhitespace(content);
}

function normalizeWhitespace(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function isDuplicateMessage(
  messages: ChatGPTMessage[],
  role: string,
  content: string,
): boolean {
  return messages.some(
    (message) => message.role === role && message.content === content,
  );
}
