import XCTest

/// Takes the App Store screenshots (1320 x 2868 on the iPhone Pro Max simulator). Run only by the GitHub workflow
/// "iPhone screenshots" (`.github/workflows/ios-screenshots.yml`), which passes the Free demo account made for App
/// Review in DEMO_USERNAME / DEMO_PASSWORD (GitHub Secrets) and a folder in SCREENSHOT_DIR. Without the demo account
/// the test is skipped.
///
/// It only looks around: it never marks a day complete, writes, or changes settings on the account. The one change
/// it can make is starting the next Anki day when the previous one is finished, so a card can be shown.
final class ScreenshotTests: XCTestCase {
    private var app: XCUIApplication!
    private let wait: TimeInterval = 30

    override func setUpWithError() throws {
        continueAfterFailure = false
    }

    func testAppStoreScreenshots() throws {
        let env = ProcessInfo.processInfo.environment
        guard let user = env["DEMO_USERNAME"], !user.isEmpty,
              let password = env["DEMO_PASSWORD"], !password.isEmpty else {
            throw XCTSkip("No demo account: set DEMO_USERNAME and DEMO_PASSWORD")
        }
        app = XCUIApplication()
        app.launch()
        signIn(user, password)

        // 1. Home, with the "Day N complete" progress once it has loaded
        waitForHome()
        let progressLine = app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", " days")).firstMatch
        _ = progressLine.waitForExistence(timeout: 10)
        pause(1.5)
        snap("01-home")

        // 2. Anki: a flashcard with its answer shown
        openSection("Anki vocabulary")
        let showAnswer = app.buttons["Show answer"]
        let startNext = app.buttons["Start next day"]
        XCTAssertTrue(waitForAny([showAnswer, startNext]), "Anki opened on neither a card nor the day-done screen")
        if !showAnswer.exists && startNext.exists { tapScrolling(startNext) }
        XCTAssertTrue(showAnswer.waitForExistence(timeout: wait), "No flashcard to show (daily word limit reached?)")
        showAnswer.tap()
        XCTAssertTrue(app.buttons["Answer shown"].waitForExistence(timeout: 10))
        pause(1.5)
        snap("02-anki")

        // 3. Kwiziq: a study day with its lesson chips
        relaunchToHome()
        openSection("Kwiziq")
        XCTAssertTrue(waitForAny([app.buttons["Mark day complete"], app.buttons["Next ›"]]), "Kwiziq day didn't open")
        pause(1.5)
        snap("03-kwiziq")

        // 4. Writing with AI feedback: the demo's finished Day 1 entry (step back if today's day is still empty)
        relaunchToHome()
        openSection("Writing")
        let previous = app.buttons["‹ Previous"]
        XCTAssertTrue(previous.waitForExistence(timeout: wait), "Writing didn't open")
        let feedback = app.staticTexts["✦ Feedback"]
        var steps = 0
        while !feedback.waitForExistence(timeout: 3) && previous.isEnabled && steps < 3 {
            previous.tap()
            steps += 1
        }
        pause(1.5)
        snap("04-writing")
        if feedback.exists {
            // Scroll by a fixed amount so the feedback itself fills the screen (dragging on the feedback, not the
            // text box, so the page scrolls rather than the box).
            let start = feedback.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5))
            start.press(forDuration: 0.1, thenDragTo: start.withOffset(CGVector(dx: 0, dy: -380)))
            pause(1.5)
            snap("04b-writing-feedback")
        }

        // 5. Home in the Paper theme (the theme is saved on the device only, so the account isn't changed)
        relaunchToHome()
        tapLabel("Paper")
        _ = progressLine.waitForExistence(timeout: 10)
        pause(1.5)
        snap("05-home-paper")
        tapLabel("Midnight")
    }

    // MARK: Steps

    private func signIn(_ user: String, _ password: String) {
        let usernameTab = app.buttons["Username"]
        XCTAssertTrue(usernameTab.waitForExistence(timeout: wait), "The sign-in screen didn't appear")
        usernameTab.tap()
        // In username mode the sign-in screen has exactly one text field and one password field.
        let field = app.textFields.firstMatch
        XCTAssertTrue(field.waitForExistence(timeout: 5))
        field.tap()
        field.typeText(user)
        let secure = app.secureTextFields.firstMatch
        secure.tap()
        secure.typeText(password)
        app.buttons["Sign in"].tap()
        // iOS can offer to save the password; say no if it does.
        let notNow = app.buttons["Not Now"]
        if notNow.waitForExistence(timeout: 4) { notNow.tap() }
    }

    private func waitForHome() {
        XCTAssertTrue(app.buttons["Log out"].waitForExistence(timeout: 45), "Home didn't appear (wrong demo password?)")
    }

    /// Restarts the app: the session is kept, so it opens on Home. Simpler and steadier than finding "back".
    private func relaunchToHome() {
        app.terminate()
        app.launch()
        waitForHome()
    }

    private func openSection(_ title: String) {
        let row = app.buttons.matching(NSPredicate(format: "label BEGINSWITH %@", title)).firstMatch
        XCTAssertTrue(row.waitForExistence(timeout: wait), "No \(title) row on Home")
        tapScrolling(row)
    }

    private func tapLabel(_ label: String) {
        let element = app.descendants(matching: .any).matching(NSPredicate(format: "label == %@", label)).firstMatch
        XCTAssertTrue(element.waitForExistence(timeout: 10), "Nothing labelled \(label)")
        element.tap()
    }

    // MARK: Helpers

    private func tapScrolling(_ element: XCUIElement) {
        var swipes = 0
        while !element.isHittable && swipes < 5 {
            app.swipeUp()
            swipes += 1
        }
        element.tap()
    }

    private func waitForAny(_ elements: [XCUIElement], timeout: TimeInterval = 30) -> Bool {
        let end = Date().addingTimeInterval(timeout)
        while Date() < end {
            if elements.contains(where: { $0.exists }) { return true }
            pause(0.5)
        }
        return false
    }

    private func pause(_ seconds: TimeInterval) {
        _ = XCTWaiter.wait(for: [XCTestExpectation(description: "pause")], timeout: seconds)
    }

    /// Saves the screen both into the test results and, when SCREENSHOT_DIR is set, as NAME.png in that folder.
    private func snap(_ name: String) {
        let shot = XCUIScreen.main.screenshot()
        let attachment = XCTAttachment(screenshot: shot)
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
        if let dir = ProcessInfo.processInfo.environment["SCREENSHOT_DIR"], !dir.isEmpty {
            let folder = URL(fileURLWithPath: dir)
            try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
            try? shot.pngRepresentation.write(to: folder.appendingPathComponent(name + ".png"))
        }
    }
}
