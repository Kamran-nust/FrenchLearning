import Foundation

/// Permission to send writing to Google's AI - the same rules as the web app (`frontend/src/shared/aiConsent.js`).
///
/// AI writing feedback sends the day's writing task and the person's text to Google's Gemini service. Before the
/// first request the app asks (App Review guideline 5.1.2(i)); the answer is saved to the account as `ai-consent`
/// ({"agreed": true, "at": ...}), so it is asked once, not on every device.
enum AiConsent {
    static let key = "ai-consent"

    /// True only for a saved "yes"; anything else (nothing saved, unreadable, a "no") means ask first.
    static func isGiven(_ text: String?) -> Bool {
        guard let text, let data = text.data(using: .utf8),
              let object = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let agreed = object["agreed"] as? NSNumber,
              CFGetTypeID(agreed) == CFBooleanGetTypeID() else { return false }
        return agreed.boolValue
    }

    static func encode(at date: Date) -> String {
        let f = ISO8601DateFormatter()
        f.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
        return #"{"agreed":true,"at":""# + f.string(from: date) + #""}"#
    }
}
