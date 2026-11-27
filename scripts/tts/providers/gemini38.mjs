import { postJson } from "./_http.mjs";

export const id = "gemini38";
// 3.8 replaces 3.1, which Google now lists as legacy. 3.1 degrades over a single
// long generation (high-frequency detail falls away and pitch wobbles from the
// first minute on); 3.8 is billed as stable across multi-minute narration.
// Override with GEMINI_TTS_MODEL=gemini-3.8-flash-lite-tts to compare.
export const model = process.env.GEMINI_TTS_MODEL || "gemini-3.8-flash-tts";
const NAMES = {
  "gemini-3.8-flash-tts": "Gemini · 3.8 Flash TTS",
  "gemini-3.8-flash-lite-tts": "Gemini · 3.8 Flash-Lite TTS",
};
export const label = NAMES[model] ?? `Gemini · ${model}`;
export const defaultVoice = "Charon";
export const envKey = "GEMINI_API_KEY";

// 3.8 reads the input as a verbatim transcript, so direction goes in the
// style annotation, never inline. Google's guidance is to keep it short and
// identical across calls: long persona prompts are the main cause of drift.
const STYLE = process.env.GEMINI_TTS_STYLE ?? "Measured, warm audiobook narration of narrative nonfiction.";

export async function synthesize(text, { voice = defaultVoice, apiKey }) {
  const content = { type: "text", text };
  if (STYLE) content.annotations = [{ type: "speech_metadata", style: STYLE }];
  const res = await postJson("https://generativelanguage.googleapis.com/v1beta/interactions", {
    headers: { "x-goog-api-key": apiKey },
    body: {
      model,
      input: [{ type: "user_input", content: [content] }],
      response_format: { type: "audio" },
      generation_config: { speech_config: [{ voice }] },
    },
  });
  const json = await res.json();
  const data = findAudio(json);
  if (!data) throw new Error(`no audio in Gemini response: ${JSON.stringify(json).slice(0, 400)}`);
  // Unary responses are a complete WAV (24kHz mono s16le) with a RIFF header.
  return { audio: Buffer.from(data, "base64"), format: "wav" };
}

// The Interactions response nests the audio under outputs; find the first
// base64 payload rather than hard-coding a path the preview API may reshape.
function findAudio(node) {
  if (!node || typeof node !== "object") return null;
  if (typeof node.data === "string" && node.data.length > 1000) return node.data;
  for (const v of Object.values(node)) { const hit = findAudio(v); if (hit) return hit; }
  return null;
}
