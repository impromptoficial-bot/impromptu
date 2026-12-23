package com.mamutherd.impromptu.instrumentos

import com.mamutherd.impromptu.datos.Nota
import kotlin.math.abs

/**
 * Técnicas de guitarra y bajo (pedido 56), las mismas reglas que la web
 * (packages/core/src/tecnicas.ts). En el celular la IA no entrega la curva de afinación, así que
 * aquí se reconocen las de notas ligadas en la misma cuerda: slide, hammer-on, pull-off y tapping.
 */
object Tecnicas {
    /** Dos notas están ligadas si entre el fin de una y el inicio de la otra hay menos que esto (s). */
    const val LIGADO = 0.05

    /** Símbolo de cada técnica, como en la tablatura. */
    val SIMBOLO = mapOf(
        "bend" to "b",
        "slide-arriba" to "/",
        "slide-abajo" to "\\",
        "hammer" to "h",
        "pull" to "p",
        "tap" to "t",
    )

    /** Marca las técnicas que se reconocen; las notas que ya traen una se respetan. */
    fun marcar(notas: List<Nota>): List<Nota> {
        val salida = notas.toMutableList()
        val porCuerda = salida.indices.filter { salida[it].cuerda != null && salida[it].traste != null }
            .groupBy { salida[it].cuerda!! }
        for (indices in porCuerda.values) {
            val orden = indices.sortedBy { salida[it].inicio }
            for (k in 1 until orden.size) {
                val a = salida[orden[k - 1]]
                val i = orden[k]
                val b = salida[i]
                if (b.tecnica != null) continue
                val hueco = b.inicio - a.fin
                if (abs(hueco) > LIGADO) continue
                val salto = b.traste!! - a.traste!!
                if (salto == 0) continue
                val sube = salto > 0
                val tecnica = when {
                    // Más fuerte que la anterior: se pulsó (la octava de una línea de bajo).
                    salto >= 5 -> if (b.fuerza <= a.fuerza) "tap" else null
                    abs(salto) >= 3 -> if (sube) "slide-arriba" else "slide-abajo"
                    b.fuerza < a.fuerza * 0.9 -> if (sube) "hammer" else "pull"
                    else -> null
                }
                if (tecnica != null) salida[i] = b.copy(tecnica = tecnica)
            }
        }
        return salida
    }
}
