import XCTest
@testable import FrenchNCLC7

/// Permission to send writing to Google's AI: the same cases as the web (storeReview.test.jsx) and Android tests.
final class AiConsentTests: XCTestCase {
    func testOnlyASavedYesCountsAsPermission() {
        XCTAssertFalse(AiConsent.isGiven(nil))
        XCTAssertFalse(AiConsent.isGiven(""))
        XCTAssertFalse(AiConsent.isGiven("junk"))
        XCTAssertFalse(AiConsent.isGiven(#"{"agreed":false}"#))
        XCTAssertFalse(AiConsent.isGiven(#"{"agreed":"true"}"#))
        XCTAssertFalse(AiConsent.isGiven(#"{"agreed":1}"#))
        XCTAssertTrue(AiConsent.isGiven(#"{"agreed":true,"at":"2026-12-01T00:00:00.000Z"}"#))
    }

    func testSavesTheSameShapeAsTheWebApp() {
        let text = AiConsent.encode(at: Date(timeIntervalSince1970: 1_796_551_200)) // 2026-12-06T10:00:00Z
        XCTAssertEqual(text, #"{"agreed":true,"at":"2026-12-06T10:00:00.000Z"}"#)
        XCTAssertTrue(AiConsent.isGiven(text))
    }
}
