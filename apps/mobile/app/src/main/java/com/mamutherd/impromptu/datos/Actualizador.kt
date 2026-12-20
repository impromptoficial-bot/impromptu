package com.mamutherd.impromptu.datos

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

/**
 * Actualizador (Jacobo, 2026-12-20): al abrir la app mira el último release del repositorio en
 * GitHub. Si trae un APK más nuevo, el inicio muestra un aviso con "Descargar": el navegador baja
 * el APK firmado con la misma llave y Android lo instala encima, sin perder las piezas.
 */
object Actualizador {
    private const val ULTIMO = "https://api.github.com/repos/jjacobolalvarez34-rgb/impromptu/releases/latest"

    data class Version(val version: String, val apk: String, val pagina: String, val megas: Int)

    /** La versión nueva, si la hay. Compose redibuja el aviso al cambiar. */
    var nueva by mutableStateOf<Version?>(null)
        private set

    /** "Más tarde": no vuelve a salir hasta abrir la app otra vez. */
    fun descartar() {
        nueva = null
    }

    fun buscar(actual: String, alcance: CoroutineScope) {
        alcance.launch(Dispatchers.IO) {
            runCatching { ultimo(actual) }.getOrNull()?.let { nueva = it }
        }
    }

    private fun ultimo(actual: String): Version? {
        val c = URL(ULTIMO).openConnection() as HttpURLConnection
        c.connectTimeout = 10_000
        c.readTimeout = 10_000
        c.setRequestProperty("Accept", "application/vnd.github+json")
        c.setRequestProperty("User-Agent", "Impromptu")
        try {
            if (c.responseCode != 200) return null
            return deRelease(JSONObject(c.inputStream.bufferedReader().readText()), actual)
        } finally {
            c.disconnect()
        }
    }

    /** Lee la respuesta de GitHub; null si no hay un APK más nuevo que `actual`. */
    fun deRelease(r: JSONObject, actual: String): Version? {
        if (r.optBoolean("draft") || r.optBoolean("prerelease")) return null
        val tag = r.optString("tag_name")
        if (!esMasNueva(tag, actual)) return null
        val assets = r.optJSONArray("assets") ?: return null
        for (i in 0 until assets.length()) {
            val a = assets.getJSONObject(i)
            if (a.optString("name").endsWith(".apk", ignoreCase = true)) {
                return Version(
                    version = tag.removePrefix("v").removePrefix("V"),
                    apk = a.optString("browser_download_url"),
                    pagina = r.optString("html_url"),
                    megas = (a.optLong("size") / 1_000_000).toInt(),
                )
            }
        }
        return null
    }
}

/** "v0.10.1" es más nueva que "0.9.3". Solo cuentan los tres primeros números. */
fun esMasNueva(candidata: String, actual: String): Boolean {
    fun partes(v: String) = v.trimStart('v', 'V').split('.', '-').take(3).map { it.toIntOrNull() ?: 0 }
    val a = partes(candidata)
    val b = partes(actual)
    for (i in 0 until 3) {
        val d = a.getOrElse(i) { 0 } - b.getOrElse(i) { 0 }
        if (d != 0) return d > 0
    }
    return false
}
