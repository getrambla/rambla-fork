import ExpoModulesCore
import Foundation

public final class RamblaCompressionModule: Module {
  public func definition() -> ModuleDefinition {
    Name("RamblaCompression")

    Function("decodeBase64") { (input: String) throws -> Data in
      guard let decoded = Data(base64Encoded: input, options: .ignoreUnknownCharacters) else {
        throw RamblaCompressionError.invalidStream
      }
      return decoded
    }

    AsyncFunction("deflateRaw") { (input: Data, _: Int?) throws -> Data in
      try DeflateRawCodec.deflate(input)
    }

    AsyncFunction("inflateRaw") { (input: Data, maxOutputBytes: Int) throws -> Data in
      try DeflateRawCodec.inflate(input, maxOutputBytes: maxOutputBytes)
    }
  }
}
