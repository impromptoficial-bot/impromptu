package com.mamutherd.impromptu

import com.mamutherd.impromptu.datos.Local
import com.mamutherd.impromptu.datos.Nota
import com.mamutherd.impromptu.datos.Origen
import com.mamutherd.impromptu.datos.Pedal
import com.mamutherd.impromptu.datos.Pieza
import com.mamutherd.impromptu.datos.Remota
import com.mamutherd.impromptu.datos.TakeJson
import com.mamutherd.impromptu.datos.TipoPedal
import com.mamutherd.impromptu.datos.planear
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Test

/** Mismas pruebas que apps/web/src/cuenta/plan.test.ts, más la traducción Pieza ↔ Take. */
class NubeTest {
    private val t1 = 1_000L
    private val t2 = 2_000L

    @Test
    fun laPrimeraVezSubeTodoYBajaLoNuevo() {
        val p = planear(listOf(Local("a", t1), Local("b", t1)), listOf(Remota("c", t1, false)), emptySet())
        assertEquals(listOf("a", "b"), p.subir)
        assertEquals(listOf("c"), p.bajar)
        assertEquals(emptyList<String>(), p.quitarLocal)
    }

    @Test
    fun ganaLaMasReciente() {
        val p = planear(
            listOf(Local("a", t2), Local("b", t1), Local("c", t1)),
            listOf(Remota("a", t1, false), Remota("b", t2, false), Remota("c", t1, false)),
            setOf("a", "b", "c"),
        )
        assertEquals(listOf("a"), p.subir)
        assertEquals(listOf("b"), p.bajar)
    }

    @Test
    fun nuncaBorraLoQueNoSeHabiaSincronizado() {
        val p = planear(listOf(Local("a", t1)), listOf(Remota("a", t2, true)), emptySet())
        assertEquals(listOf("a"), p.subir)
        assertEquals(emptyList<String>(), p.quitarLocal)
    }

    @Test
    fun quitaLaBorradaEnOtroEquipo() {
        val p = planear(listOf(Local("a", t1)), listOf(Remota("a", t2, true)), setOf("a"))
        assertEquals(listOf("a"), p.quitarLocal)
    }

    @Test
    fun siSeEditoDespuesDelBorradoLaSube() {
        val p = planear(listOf(Local("a", t2)), listOf(Remota("a", t1, true)), setOf("a"))
        assertEquals(listOf("a"), p.subir)
    }

    private val pieza = Pieza(
        id = "p1",
        titulo = "Prueba",
        creada = 1_765_000_000_000,
        origen = Origen.Teclado,
        notas = listOf(
            Nota(60, 0.0, 0.5, 90, mano = "R", dedo = 1),
            Nota(48, 0.25, 1.0, 70, mano = "L"),
        ),
        pedales = listOf(Pedal(TipoPedal.Sustain, 0.1, 127), Pedal(TipoPedal.Sustain, 0.9, 0)),
        actualizada = 1_765_000_100_000,
    )

    @Test
    fun ida_y_vuelta_sin_perder_nada() {
        val take = TakeJson.deTake(pieza, null)
        assertEquals("piano", take.getJSONArray("tracks").getJSONObject(0).getString("instrument"))
        assertEquals("midi-live", take.getJSONArray("tracks").getJSONObject(0).getJSONArray("notes").getJSONObject(0).getString("origin"))
        val vuelta = TakeJson.dePieza(JSONObject(take.toString()))
        assertEquals(pieza.notas.sortedWith(compareBy({ it.inicio }, { it.tecla })), vuelta.notas)
        assertEquals(pieza.pedales, vuelta.pedales)
        assertEquals(pieza.creada, vuelta.creada)
        assertEquals(pieza.actualizada, vuelta.actualizada)
        assertEquals(Origen.Teclado, vuelta.origen)
    }

    @Test
    fun conservaLoDeLaWebSiLasNotasNoCambian() {
        // Una Take de la web con datos que el celular no maneja (tempo, dedos puestos a mano).
        val base = TakeJson.deTake(pieza, null)
            .put("tempoMap", org.json.JSONArray().put(JSONObject().put("time", 0).put("bpm", 96)))
        base.getJSONArray("tracks").getJSONObject(0).getJSONArray("notes").getJSONObject(0).put("fingerSource", "user")
        val local = TakeJson.dePieza(base).copy(titulo = "Nuevo nombre", actualizada = 1_765_000_200_000)
        val subida = TakeJson.deTake(local, base)
        assertEquals("Nuevo nombre", subida.getString("title"))
        assertEquals(96, subida.getJSONArray("tempoMap").getJSONObject(0).getInt("bpm"))
        assertEquals("user", subida.getJSONArray("tracks").getJSONObject(0).getJSONArray("notes").getJSONObject(0).getString("fingerSource"))
    }

    @Test
    fun fechasDePostgres() {
        assertEquals("2026-12-20T16:20:42.234845Z", com.mamutherd.impromptu.datos.Nube.normalizarFecha("2026-12-20T16:20:42.234845+00:00"))
    }
}
