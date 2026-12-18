import { requireNativeView } from "expo";
import { useCallback, useMemo } from "react";
import type { StyleProp, ViewStyle } from "react-native";

import type {
  RamblaTerminalCellMetrics,
  RamblaTerminalFrame,
  RamblaTerminalTheme,
} from "./contract";
import { encodeTerminalCustomGlyphs, type RamblaTerminalCustomGlyph } from "./custom-glyphs";
import { encodeTerminalFrame, type NativeRamblaTerminalFrame } from "./frame-encoding";

export * from "./contract";

export interface RamblaTerminalViewProps {
  frame: RamblaTerminalFrame;
  theme: RamblaTerminalTheme;
  fontFamily: string;
  /** Font size in points after the system font scale is applied. */
  fontSize: number;
  onCellMetrics?: (metrics: RamblaTerminalCellMetrics) => void;
  style?: StyleProp<ViewStyle>;
}

interface NativeRamblaTerminalViewProps extends Omit<
  RamblaTerminalViewProps,
  "frame" | "onCellMetrics"
> {
  frame: NativeRamblaTerminalFrame;
  customGlyphs: RamblaTerminalCustomGlyph[];
  onCellMetrics?: (event: { nativeEvent: RamblaTerminalCellMetrics }) => void;
}

const NativeRamblaTerminalView = requireNativeView<NativeRamblaTerminalViewProps>("RamblaTerminal");
const CUSTOM_GLYPHS = encodeTerminalCustomGlyphs();

export function RamblaTerminalView({ frame, onCellMetrics, ...props }: RamblaTerminalViewProps) {
  const nativeFrame = useMemo(() => encodeTerminalFrame(frame), [frame]);
  const handleCellMetrics = useCallback(
    (event: { nativeEvent: RamblaTerminalCellMetrics }) => onCellMetrics?.(event.nativeEvent),
    [onCellMetrics],
  );
  return (
    <NativeRamblaTerminalView
      {...props}
      frame={nativeFrame}
      customGlyphs={CUSTOM_GLYPHS}
      onCellMetrics={handleCellMetrics}
    />
  );
}
