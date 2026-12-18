import type { PluginRamblaApi } from "./reference-api.js";
import { createContext, useContext, type ReactNode } from "react";

const RamblaApiContext = createContext<PluginRamblaApi | null>(null);

export function useRamblaContextValue(): PluginRamblaApi | null {
  return useContext(RamblaApiContext);
}

export function RamblaApiProvider({
  children,
  rambla,
}: {
  children: ReactNode;
  rambla: PluginRamblaApi;
}) {
  return <RamblaApiContext.Provider value={rambla}>{children}</RamblaApiContext.Provider>;
}

export function useRambla(): PluginRamblaApi {
  const rambla = useRamblaContextValue();
  if (!rambla) throw new Error("useRambla must run inside a contributed plugin surface");
  return rambla;
}
