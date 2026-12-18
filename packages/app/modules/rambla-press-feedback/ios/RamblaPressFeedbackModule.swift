import ExpoModulesCore
import UIKit

public class RamblaPressFeedbackModule: Module {
  public func definition() -> ModuleDefinition {
    Name("RamblaPressFeedback")
    View(RamblaPressFeedbackView.self) {
      Prop("tint") { (view: RamblaPressFeedbackView, color: UIColor) in view.tint = color }
      Prop("radius") { (view: RamblaPressFeedbackView, radius: Double) in view.radius = radius }
      Prop("resetKey") { (view: RamblaPressFeedbackView, key: String) in view.reset(key) }
      AsyncFunction("acknowledge") { (view: RamblaPressFeedbackView) in view.acknowledge() }
    }
  }
}

final class RamblaPressFeedbackView: ExpoView {
  var tint = UIColor.clear
  var radius: Double = 0
  private var acknowledged = false
  private var resetKey = ""
  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    isOpaque = false
    isUserInteractionEnabled = false
  }
  func acknowledge() { acknowledged = true; setNeedsDisplay() }
  func reset(_ key: String) {
    if key != resetKey { resetKey = key; acknowledged = false; setNeedsDisplay() }
  }
  override func draw(_ rect: CGRect) {
    if acknowledged { tint.setFill(); UIBezierPath(roundedRect: bounds, cornerRadius: radius).fill() }
  }
}
