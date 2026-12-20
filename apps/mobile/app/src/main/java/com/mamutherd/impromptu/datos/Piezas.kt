package com.mamutherd.impromptu.datos

import android.content.Context
import androidx.compose.runtime.mutableStateListOf
import org.json.JSONObject
import java.io.File
import java.util.UUID

/**
 * Las piezas guardadas, una por archivo JSON en la memoria interna de la app. La lista es un
 * estado de Compose: las pantallas se actualizan solas al guardar o borrar.
 */
/**
 * Lee las piezas guardadas en la carpeta, de la más nueva a la más vieja. Entiende también los
 * archivos de versiones anteriores de la app (sin "actualizada"): ninguna grabación se pierde al
 * actualizar. Un archivo dañado se salta, pero no se borra.
 */
fun leerPiezas(carpeta: File): List<Pieza> =
    carpeta.listFiles { f -> f.extension == "json" }.orEmpty().mapNotNull { f ->
        runCatching { Pieza.deJson(JSONObject(f.readText())) }.getOrNull()
    }.sortedByDescending { it.creada }

class Piezas(context: Context) {
    private val carpeta = File(context.filesDir, "piezas").apply { mkdirs() }
    private val prefs = context.getSharedPreferences("piezas", Context.MODE_PRIVATE)

    val lista = mutableStateListOf<Pieza>()

    init {
        lista.addAll(leerPiezas(carpeta))
    }

    fun buscar(id: String) = lista.firstOrNull { it.id == id }

    /** Cambios para la nube (pedido 69): la cuenta se engancha aquí. */
    sealed interface Cambio {
        data class Guardada(val pieza: Pieza) : Cambio
        data class Borrada(val id: String) : Cambio
    }
    var alCambiar: ((Cambio) -> Unit)? = null

    /** Guarda un cambio hecho en el celular: marca la fecha y avisa a la nube. */
    fun guardar(pieza: Pieza) {
        val conFecha = pieza.copy(actualizada = maxOf(System.currentTimeMillis(), pieza.creada))
        escribir(conFecha)
        alCambiar?.invoke(Cambio.Guardada(conFecha))
    }

    /** Guarda tal cual una pieza que llegó de la nube (sin marcar fecha ni avisar). */
    fun guardarDeNube(pieza: Pieza) = escribir(pieza)

    private fun escribir(pieza: Pieza) {
        val tmp = File(carpeta, "${pieza.id}.json.tmp")
        tmp.writeText(pieza.aJson().toString())
        tmp.renameTo(File(carpeta, "${pieza.id}.json"))
        val i = lista.indexOfFirst { it.id == pieza.id }
        if (i >= 0) lista[i] = pieza else lista.add(0, pieza)
    }

    fun borrar(id: String) {
        borrarDeNube(id)
        alCambiar?.invoke(Cambio.Borrada(id))
    }

    /** Quita una pieza que se borró en otro equipo. */
    fun borrarDeNube(id: String) {
        File(carpeta, "$id.json").delete()
        lista.removeAll { it.id == id }
    }

    fun renombrar(id: String, titulo: String) {
        val p = buscar(id) ?: return
        guardar(p.copy(titulo = titulo.trim().ifEmpty { p.titulo }))
    }

    /** "Grabación 3", "Micrófono 2"…: numeración propia de cada origen. */
    fun siguienteTitulo(base: String): String {
        val n = prefs.getInt(base, 0) + 1
        prefs.edit().putInt(base, n).apply()
        return "$base $n"
    }

    fun nueva(titulo: String, origen: Origen, notas: List<Nota>, pedales: List<Pedal>, instrumento: String = "piano") = Pieza(
        id = UUID.randomUUID().toString(),
        titulo = titulo,
        creada = System.currentTimeMillis(),
        origen = origen,
        // Piano sin manos: se decide qué mano toca cada nota (pedido 36).
        notas = (if (instrumento == "piano" && notas.all { it.mano == null }) com.mamutherd.impromptu.instrumentos.Manos.separar(notas) else notas)
            .sortedWith(compareBy({ it.inicio }, { it.tecla })),
        pedales = pedales.sortedBy { it.tiempo },
        instrumento = instrumento,
    )
}
