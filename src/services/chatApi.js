/**
 * Frontend -> backend contract for AI chat.
 *
 * When backend is not running, this module throws so UI can fall back.
 */
export async function fetchBotReply({ message, history }) {
  const payload = { message, history };

  // Keep it relative so you can later deploy with the same origin.
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }

  const data = await res.json();
  // Expected shape: { reply: string }
  if (!data || typeof data.reply !== "string") {
    throw new Error("Unexpected API response");
  }

  return data.reply;
}

