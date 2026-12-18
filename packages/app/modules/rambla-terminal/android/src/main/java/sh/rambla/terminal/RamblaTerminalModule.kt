package sh.rambla.terminal

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class RamblaTerminalModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("RamblaTerminal")

    View(RamblaTerminalView::class) {
      Events("onCellMetrics")

      Prop("frame") { view: RamblaTerminalView, frame: TerminalFrameRecord -> view.setFrame(frame) }
      Prop("theme") { view: RamblaTerminalView, theme: TerminalThemeRecord -> view.setTheme(theme) }
      Prop("fontFamily") { view: RamblaTerminalView, family: String -> view.setFontFamily(family) }
      Prop("fontSize") { view: RamblaTerminalView, size: Double -> view.setFontSize(size) }
      Prop("customGlyphs") { view: RamblaTerminalView, glyphs: List<TerminalCustomGlyphRecord> ->
        view.setCustomGlyphs(glyphs)
      }

      OnViewDidUpdateProps { view: RamblaTerminalView -> view.commit() }
    }

    View(RamblaTerminalInputView::class) {
      Events("onTerminalInput", "onTerminalKey", "onFocusChange")

      AsyncFunction("focusInput") { view: RamblaTerminalInputView -> view.focusInput() }
      AsyncFunction("showKeyboard") { view: RamblaTerminalInputView -> view.showKeyboard() }
      AsyncFunction("blurInput") { view: RamblaTerminalInputView -> view.blurInput() }
    }
  }
}
