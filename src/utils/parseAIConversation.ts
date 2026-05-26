import { parseChatGPTHTML } from "./chatgptParser";
import { parseGeminiHTML } from "./geminiParser";
import { parseClaudeHTML } from "./claudeParser";

export function parseAIConversation(html: string, platform: string) {
  switch (platform) {
    case "ChatGPT":
      return parseChatGPTHTML(html);

    case "Gemini":
      return parseGeminiHTML(html);

    case "Claude":
      return parseClaudeHTML(html);

    default:
      return null;
  }
}
