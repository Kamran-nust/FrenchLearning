package com.frenchnclc7.app

import com.frenchnclc7.app.data.AiConsent
import java.time.Instant
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

/** Permission to send writing to Google's AI: the same cases as the web tests (storeReview.test.jsx). */
class AiConsentTest {
    @Test
    fun onlyASavedYesCountsAsPermission() {
        assertFalse(AiConsent.isGiven(null))
        assertFalse(AiConsent.isGiven(""))
        assertFalse(AiConsent.isGiven("junk"))
        assertFalse(AiConsent.isGiven("""{"agreed":false}"""))
        assertFalse(AiConsent.isGiven("""{"agreed":"true"}"""))
        assertTrue(AiConsent.isGiven("""{"agreed":true,"at":"2026-12-01T00:00:00.000Z"}"""))
    }

    @Test
    fun savesTheSameShapeAsTheWebApp() {
        val text = AiConsent.encode(Instant.parse("2026-12-06T10:00:00Z"))
        assertEquals("""{"agreed":true,"at":"2026-12-06T10:00:00Z"}""", text)
        assertTrue(AiConsent.isGiven(text))
    }
}
