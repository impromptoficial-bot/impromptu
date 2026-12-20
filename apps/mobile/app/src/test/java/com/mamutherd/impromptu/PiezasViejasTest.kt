package com.mamutherd.impromptu

import com.mamutherd.impromptu.datos.Local
import com.mamutherd.impromptu.datos.Origen
import com.mamutherd.impromptu.datos.TipoPedal
import com.mamutherd.impromptu.datos.leerPiezas
import com.mamutherd.impromptu.datos.planear
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File
import java.nio.file.Files

/**
 * Las grabaciones que ya están en el celular no se pierden al actualizar la app (pedido 69).
 *
 * Los archivos de abajo tienen el formato exacto que guardaba la versión 0.1.0 (sin "actualizada").
 * Se escriben en una carpeta real y se leen con la misma función que usa la app al abrir.
 */
class PiezasViejasTest {
    private val piano = """
        {"version":1,"id":"a1","titulo":"Toma 1","creada":1763500000000,"origen":"teclado",
         "instrumento":"piano",
         "notas":[{"tecla":60,"inicio":0.5,"fin":1.25,"fuerza":90,"mano":"right","dedo":1},
                  {"tecla":64,"inicio":1.0,"fin":2.0,"fuerza":70}],
         "pedales":[{"tipo":"sustain","tiempo":0.4,"valor":127},
                    {"tipo":"sustain","tiempo":2.1,"valor":0},
                    {"tipo":"soft","tiempo":0.0,"valor":127}]}
    """.trimIndent()

    private val guitarra = """
        {"version":1,"id":"b2","titulo":"Micrófono 3","creada":1763600000000,"origen":"microfono",
         "instrumento":"guitarra",
         "notas":[{"tecla":52,"inicio":0.0,"fin":0.8,"fuerza":80,"cuerda":6,"traste":0,"tecnica":"slide"}],
         "pedales":[]}
    """.trimIndent()

    /** Las primeras versiones no guardaban "instrumento" ni "origen". */
    private val muyVieja = """
        {"version":1,"id":"c3","titulo":"La primera","creada":1763000000000,
         "notas":[{"tecla":72,"inicio":0.0,"fin":0.5,"fuerza":64}],"pedales":[]}
    """.trimIndent()

    private fun carpetaCon(vararg archivos: Pair<String, String>): File {
        val dir = Files.createTempDirectory("piezas").toFile()
        for ((nombre, texto) in archivos) File(dir, nombre).writeText(texto)
        return dir
    }

    @Test
    fun seLeenTodasLasGrabacionesDeLaVersionAnterior() {
        val dir = carpetaCon("a1.json" to piano, "b2.json" to guitarra, "c3.json" to muyVieja)
        val piezas = leerPiezas(dir)

        assertEquals(listOf("b2", "a1", "c3"), piezas.map { it.id })

        val p = piezas.first { it.id == "a1" }
        assertEquals("Toma 1", p.titulo)
        assertEquals(Origen.Teclado, p.origen)
        assertEquals(2, p.notas.size)
        assertEquals("right", p.notas[0].mano)
        assertEquals(1, p.notas[0].dedo)
        assertEquals(1.25, p.notas[0].fin, 0.0)
        assertEquals(listOf(TipoPedal.Sustain, TipoPedal.Sustain, TipoPedal.UnaCorda), p.pedales.map { it.tipo })
        // Sin "actualizada": cuenta como modificada cuando se creó.
        assertEquals(p.creada, p.actualizada)

        val g = piezas.first { it.id == "b2" }
        assertEquals("guitarra", g.instrumento)
        assertEquals(6, g.notas[0].cuerda)
        assertEquals("slide", g.notas[0].tecnica)

        val v = piezas.first { it.id == "c3" }
        assertEquals("piano", v.instrumento)
        assertEquals(1, v.notas.size)
    }

    @Test
    fun guardarConLaVersionNuevaNoCambiaNada() {
        val vieja = leerPiezas(carpetaCon("a1.json" to piano)).single()
        val dir = carpetaCon("a1.json" to vieja.aJson().toString())
        assertEquals(vieja, leerPiezas(dir).single())
    }

    @Test
    fun unArchivoDanadoNoSeBorraNiTumbaALosDemas() {
        val dir = carpetaCon("a1.json" to piano, "roto.json" to "{\"id\":", "x.json.tmp" to piano)
        assertEquals(listOf("a1"), leerPiezas(dir).map { it.id })
        assertTrue(File(dir, "roto.json").exists())
    }

    @Test
    fun alEntrarALaCuentaPorPrimeraVezSeSubenYNoSeQuitan() {
        val piezas = leerPiezas(carpetaCon("a1.json" to piano, "b2.json" to guitarra))
        val plan = planear(piezas.map { Local(it.id, it.actualizada) }, emptyList(), emptySet())
        assertEquals(setOf("a1", "b2"), plan.subir.toSet())
        assertEquals(emptyList<String>(), plan.quitarLocal)
    }
}
