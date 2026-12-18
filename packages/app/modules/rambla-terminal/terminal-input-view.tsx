import { forwardRef, type Ref } from "react";
import type { ViewProps } from "react-native";

export interface RamblaTerminalInputViewHandle {
  focusInput: () => Promise<void>;
  showKeyboard: () => Promise<void>;
  blurInput: () => Promise<void>;
}

export interface RamblaTerminalInputKeyEvent {
  key: string;
  ctrl: boolean;
  shift: boolean;
  alt: boolean;
  meta: boolean;
}

export interface RamblaTerminalInputViewProps extends ViewProps {
  onTerminalInput?: (data: string) => void;
  onTerminalKey?: (event: RamblaTerminalInputKeyEvent) => void;
  onFocusChange?: (focused: boolean) => void;
}

export const RamblaTerminalInputView = forwardRef<
  RamblaTerminalInputViewHandle,
  RamblaTerminalInputViewProps
>(function RamblaTerminalInputView(
  _props: RamblaTerminalInputViewProps,
  _ref: Ref<RamblaTerminalInputViewHandle>,
) {
  return null;
});
