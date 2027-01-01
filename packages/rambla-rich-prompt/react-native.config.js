module.exports = {
  dependency: {
    platforms: {
      desktop: {
        crate: "rn-gpui-rich-prompt",
        hostComponents: [
          { name: "RamblaPromptEditorView", measured: true },
          { name: "RamblaPromptTextView", measured: true },
        ],
      },
    },
  },
};
