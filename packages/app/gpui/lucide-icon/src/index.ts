import { StyleSheet } from "react-native";
import { useLucideContext } from "lucide-react-native/context";
import RamblaLucideIconView from "./RamblaLucideIconViewNativeComponent";
import { createLucideIconFactory } from "./create-icon";

export { RamblaLucideIconView };
export type { NativeProps as RamblaLucideIconViewProps } from "./RamblaLucideIconViewNativeComponent";
export { createLucideIconFactory } from "./create-icon";

export const createGpuiLucideIcon = createLucideIconFactory({
  NativeIconView: RamblaLucideIconView,
  useLucideContext,
  flattenStyle: (style) => StyleSheet.flatten(style) as Record<string, unknown> | undefined,
});
