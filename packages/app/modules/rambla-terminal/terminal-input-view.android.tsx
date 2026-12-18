import { requireNativeView } from "expo";
import { forwardRef, useCallback, type Ref } from "react";
import type { ViewProps } from "react-native";
import type {
  RamblaTerminalInputKeyEvent,
  RamblaTerminalInputViewHandle,
  RamblaTerminalInputViewProps,
} from "./terminal-input-view";

export type {
  RamblaTerminalInputKeyEvent,
  RamblaTerminalInputViewHandle,
  RamblaTerminalInputViewProps,
};

interface NativeRamblaTerminalInputViewProps extends ViewProps {
  ref?: Ref<RamblaTerminalInputViewHandle>;
  onTerminalInput?: (event: { nativeEvent: { data: string } }) => void;
  onTerminalKey?: (event: { nativeEvent: RamblaTerminalInputKeyEvent }) => void;
  onFocusChange?: (event: { nativeEvent: { focused: boolean } }) => void;
}

const NativeRamblaTerminalInputView = requireNativeView<NativeRamblaTerminalInputViewProps>(
  "RamblaTerminal",
  "RamblaTerminalInputView",
);

export const RamblaTerminalInputView = forwardRef<
  RamblaTerminalInputViewHandle,
  RamblaTerminalInputViewProps
>(function RamblaTerminalInputView(
  { onTerminalInput, onTerminalKey, onFocusChange, ...props },
  ref,
) {
  const handleTerminalInput = useCallback(
    (event: { nativeEvent: { data: string } }) => onTerminalInput?.(event.nativeEvent.data),
    [onTerminalInput],
  );
  const handleTerminalKey = useCallback(
    (event: { nativeEvent: RamblaTerminalInputKeyEvent }) => onTerminalKey?.(event.nativeEvent),
    [onTerminalKey],
  );
  const handleFocusChange = useCallback(
    (event: { nativeEvent: { focused: boolean } }) => onFocusChange?.(event.nativeEvent.focused),
    [onFocusChange],
  );

  return (
    <NativeRamblaTerminalInputView
      {...props}
      ref={ref}
      onTerminalInput={handleTerminalInput}
      onTerminalKey={handleTerminalKey}
      onFocusChange={handleFocusChange}
    />
  );
});
