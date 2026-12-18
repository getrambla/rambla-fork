import { runAcpProvider } from "@getrambla/plugin/server/acp";
import type { ProviderRegistration } from "@getrambla/plugin/server/provider";
import { createHopliteInstallation } from "./installation.js";
import { runPhaseTransformer } from "./run-phase.js";

export function createHopliteProvider(): ProviderRegistration {
  return {
    requiresConfiguration: true,
    ...runAcpProvider({
      id: "hoplite",
      label: "Hoplite",
      description: "Hoplite's coding agent through the local `hoplite acp` bridge",
      icon: "icon.svg",
      command: ["hoplite", "acp"],
      acpOptions: { workspaceOnlyCatalog: true },
      transformers: [runPhaseTransformer],
    }),
    docsUrl: "https://rambla.sh/docs/supported-providers/hoplite",
    installation: createHopliteInstallation(),
  };
}
