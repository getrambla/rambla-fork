import ExpoModulesCore

public class RamblaTerminalModule: Module {
  public func definition() -> ModuleDefinition {
    Name("RamblaTerminal")

    View(RamblaTerminalView.self) {
      Events("onCellMetrics")

      Prop("frame") { (view: RamblaTerminalView, frame: TerminalFrameRecord) in view.setFrame(frame) }
      Prop("theme") { (view: RamblaTerminalView, theme: TerminalThemeRecord) in view.setTheme(theme) }
      Prop("fontFamily") { (view: RamblaTerminalView, family: String) in view.setFontFamily(family) }
      Prop("fontSize") { (view: RamblaTerminalView, size: Double) in view.setFontSize(size) }
      Prop("customGlyphs") { (view: RamblaTerminalView, glyphs: [TerminalCustomGlyphRecord]) in
        view.setCustomGlyphs(glyphs)
      }

      OnViewDidUpdateProps { (view: RamblaTerminalView) in view.commit() }
    }
  }
}
