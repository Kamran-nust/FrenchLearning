package com.frenchnclc7.app.data

import java.time.Instant
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull

/**
 * Permission to send writing to Google's AI - the same rules as the web app (`frontend/src/shared/aiConsent.js`).
 *
 * AI writing feedback sends the day's writing task and the person's text to Google's Gemini service. Before the
 * first request the app asks; the answer is saved to the account as `ai-consent` ({"agreed": true, "at": ...}),
 * so it is asked once, not on every device.
 */
object AiConsent {
    const val KEY = "ai-consent"

    /** True only for a saved "yes"; anything else (nothing saved, unreadable, a "no") means ask first. */
    fun isGiven(text: String?): Boolean {
        if (text.isNullOrBlank()) return false
        val root = try { Json.parseToJsonElement(text) } catch (e: Exception) { return false }
        val agreed = ((root as? JsonObject)?.get("agreed") as? JsonPrimitive)?.takeIf { !it.isString }?.booleanOrNull
        return agreed == true
    }

    fun encode(at: Instant): String = """{"agreed":true,"at":"$at"}"""
}
