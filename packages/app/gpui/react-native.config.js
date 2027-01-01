const path = require("node:path");
module.exports = {
  // This target only launches desktop. RN CLI 20.2's built-in
  // run-ios/run-android option lists conflict with the CLI's global verbose
  // option, and this app has no native mobile projects to launch.
  commands: ["build-android", "build-ios", "log-android", "log-ios", "run-android", "run-ios"].map(
    (name) => ({
      name,
      description: `${name} is not configured for Rambla GPUI`,
      func: () => {
        throw new Error(`${name} is not configured for Rambla GPUI`);
      },
    }),
  ),
  project: { desktop: {} },
  dependencies: {
    "@rambla/gpui-code-editor": {
      root: path.resolve(__dirname, "../../rambla-code-editor"),
    },
    "@rambla/gpui-rich-prompt": {
      root: path.resolve(__dirname, "../../rambla-rich-prompt"),
    },
    "@rambla/gpui-ghostty-terminal": {
      root: path.resolve(__dirname, "../../rambla-ghostty-terminal"),
    },
    "@rambla/gpui-masked-view": {
      root: path.resolve(__dirname, "masked-view"),
    },
    "@rambla/gpui-lucide-icon": {
      root: path.resolve(__dirname, "lucide-icon"),
    },
    "react-native-enriched-markdown": {
      root: path.resolve(__dirname, "../../react-native-enriched-markdown"),
    },
  },
  reactNativePath: path.dirname(require.resolve("react-native/package.json")),
};
