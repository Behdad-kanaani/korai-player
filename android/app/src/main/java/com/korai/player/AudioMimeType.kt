package com.korai.player

import java.util.Locale

internal fun resolveAudioMimeType(
    resolverMimeType: String?,
    storedMimeType: String?,
    fileName: String?
): String? {
    val reportedMimeType = sequenceOf(resolverMimeType, storedMimeType)
        .mapNotNull { it?.substringBefore(';')?.trim()?.lowercase(Locale.ROOT) }
        .firstOrNull { it.startsWith("audio/") && it != "audio/*" }
    if (reportedMimeType != null) return reportedMimeType

    val extension = fileName?.substringAfterLast('.', "")?.lowercase(Locale.ROOT)
    return when (extension) {
        "mp3" -> "audio/mpeg"
        "wav" -> "audio/wav"
        "flac" -> "audio/flac"
        "ogg", "opus" -> "audio/ogg"
        "m4a" -> "audio/mp4"
        "aac" -> "audio/aac"
        else -> null
    }
}
