import { FRAME_CODEC_DEFLATE_RAW, type FrameCodec } from "@getrambla/protocol/frame-transport";
import type { Spec as RamblaDesktopSpec } from "../../gpui/desktop/src/NativeRamblaDesktop";

export type RamblaDesktopCompressionModule = Pick<RamblaDesktopSpec, "deflateRaw" | "inflateRaw">;

function resolveRamblaDesktopCompressionModule(
  candidate: unknown,
): RamblaDesktopCompressionModule | null {
  if (!candidate || typeof candidate !== "object") {
    return null;
  }
  const module = candidate as Partial<RamblaDesktopCompressionModule>;
  if (typeof module.deflateRaw !== "function" || typeof module.inflateRaw !== "function") {
    return null;
  }
  return module as RamblaDesktopCompressionModule;
}

function getDefaultRamblaDesktopModule(): unknown {
  // oxlint-disable-next-line @typescript-eslint/no-require-imports -- Lazy lookup keeps this seam importable in Node/Vitest without mocking react-native-web.
  const { TurboModuleRegistry } = require("react-native") as typeof import("react-native");
  return TurboModuleRegistry?.get<RamblaDesktopSpec>("RamblaDesktop") ?? null;
}

function toExactArrayBuffer(input: Uint8Array): ArrayBuffer {
  if (
    input.buffer instanceof ArrayBuffer &&
    input.byteOffset === 0 &&
    input.byteLength === input.buffer.byteLength
  ) {
    return input.buffer;
  }
  const copy = new Uint8Array(input.byteLength);
  copy.set(input);
  return copy.buffer;
}

/**
 * Returns `null` on GPUI so callers skip loading the mobile `RamblaCompression`
 * TurboModule Base64 bridge.
 */
export function getNativeBase64Decoder(): ((input: string) => Uint8Array) | null {
  return null;
}

/**
 * GPUI desktop deflate-raw codec backed by Rust `flate2` in `NativeRamblaDesktop`.
 * Returns `null` when the native methods are absent so callers fall through
 * cleanly to uncompressed framing.
 */
export function createNativeDeflateRawCodec(
  _level?: number,
  nativeModule: Partial<RamblaDesktopCompressionModule> | null = getDefaultRamblaDesktopModule() as Partial<RamblaDesktopCompressionModule> | null,
): FrameCodec | null {
  const resolved = resolveRamblaDesktopCompressionModule(nativeModule);
  if (!resolved) return null;
  return {
    id: FRAME_CODEC_DEFLATE_RAW,
    encode: async (input: Uint8Array) =>
      new Uint8Array(await resolved.deflateRaw(toExactArrayBuffer(input))),
    decode: async (input: Uint8Array, maxOutputBytes: number) =>
      new Uint8Array(await resolved.inflateRaw(toExactArrayBuffer(input), maxOutputBytes)),
  };
}
