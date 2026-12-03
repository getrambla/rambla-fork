// RAMBLA-FORK: fix: 2026-10-01-fix-dictation-tail-hallucination.md: decides whether the audio left at submit holds speech.
import type { StreamingTranscriptionSession } from "../speech/speech-provider.js";

interface SpeechDetectingSession {
  detectSpeech(pcm16le: Buffer): Promise<boolean>;
}

export function canDetectSpeech(
  stt: StreamingTranscriptionSession,
): stt is StreamingTranscriptionSession & SpeechDetectingSession {
  return typeof (stt as Partial<SpeechDetectingSession>).detectSpeech === "function";
}

/** The last `tailBytes` of the forwarded audio: everything since the last commit. */
export function tailAudio(chunks: Buffer[], tailBytes: number): Buffer {
  const parts: Buffer[] = [];
  let remaining = tailBytes;
  for (let index = chunks.length - 1; index >= 0 && remaining > 0; index -= 1) {
    const chunk = chunks[index];
    if (chunk.length <= remaining) {
      parts.unshift(chunk);
      remaining -= chunk.length;
    } else {
      parts.unshift(chunk.subarray(chunk.length - remaining));
      remaining = 0;
    }
  }
  return Buffer.concat(parts);
}
