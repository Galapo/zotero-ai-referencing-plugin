export function extractCanonicalURL(
  html: string,
  platform: string,
): string | null {
  switch (platform) {
    case "ChatGPT":
      return extractChatGPTURL(html);

    case "Gemini":
      return extractGeminiURL(html);

    case "Claude":
      return extractClaudeURL(html);

    default:
      return null;
  }
}

function extractChatGPTURL(html: string): string | null {
  const match = html.match(/https:\/\/chatgpt\.com\/c\/[a-zA-Z0-9-]+/);

  return match ? match[0] : null;
}

function extractGeminiURL(html: string): string | null {
  const match = html.match(/https:\/\/gemini\.google\.com\/app\/[a-zA-Z0-9]+/);

  return match ? match[0] : null;
}

function extractClaudeURL(html: string): string | null {
  const match = html.match(/https:\/\/claude\.ai\/chat\/[a-zA-Z0-9-]+/);

  return match ? match[0] : null;
}
