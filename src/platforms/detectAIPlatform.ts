export interface DetectedPlatform {
  platform: string;
  author: string;
  seriesTitle: string;
}

export function detectAIPlatform(html: string): DetectedPlatform | null {
  if (html.includes("chatgpt.com")) {
    return {
      platform: "ChatGPT",
      author: "OpenAI",
      seriesTitle: "ChatGPT [Large Language Model]",
    };
  }

  if (html.includes("claude.ai")) {
    return {
      platform: "Claude",
      author: "Anthropic",
      seriesTitle: "Claude [Large Language Model]",
    };
  }

  if (html.includes("copilot.microsoft.com")) {
    return {
      platform: "Copilot",
      author: "Microsoft",
      seriesTitle: "Copilot [Large Language Model]",
    };
  }

  if (html.includes("gemini.google.com")) {
    return {
      platform: "Gemini",
      author: "Google",
      seriesTitle: "Gemini [Large Language Model]",
    };
  }

  if (html.includes("claude.ai")) {
    return {
      platform: "Claude",
      author: "Anthropic",
      seriesTitle: "Claude [Large Language Model]",
    };
  }

  return null;
}
