package com.mamutherd.impromptu.pantallas

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import com.mamutherd.impromptu.Impromptu
import com.mamutherd.impromptu.datos.Nube
import com.mamutherd.impromptu.ui.C3
import com.mamutherd.impromptu.ui.Etiqueta
import com.mamutherd.impromptu.ui.Tecla
import com.mamutherd.impromptu.ui.Tipos
import kotlinx.coroutines.launch
import java.text.DateFormat
import java.util.Date

/**
 * Cuenta y nube en Ajustes (pedido 69): la misma cuenta que en la web y la PC. Se entra con
 * el correo y un código de 6 cifras; las piezas del celular se suben solas sin perder nada.
 */
@Composable
fun CuentaPanel() {
    val nube = Impromptu.nube
    val alcance = rememberCoroutineScope()
    var correo by remember { mutableStateOf(nube.correo ?: "") }
    var codigo by remember { mutableStateOf("") }
    var enviando by remember { mutableStateOf(false) }

    fun conEspera(accion: suspend () -> Unit) {
        enviando = true
        alcance.launch {
            try {
                accion()
            } finally {
                enviando = false
            }
        }
    }

    Panel(Modifier.fillMaxWidth()) {
        Text("Tu cuenta y la nube", style = Tipos.TituloPanel)
        when (nube.estado) {
            Nube.Estado.Fuera -> {
                Text(
                    "Entra con tu correo y tus piezas se guardan en la nube para abrirlas en la PC o la web. Lo que ya tienes en el celular se sube solo; no se pierde nada. Las piezas son gratis; el audio y el video se quedan en el celular.",
                    style = Tipos.Secundario,
                    modifier = Modifier.padding(top = 6.dp, bottom = 10.dp),
                )
                Etiqueta("Correo", Modifier.padding(bottom = 6.dp))
                Campo(correo, { correo = it }, KeyboardType.Email, "Correo")
                Tecla(
                    if (enviando) "Enviando…" else "Enviarme un código",
                    { conEspera { nube.pedirCodigo(correo) } },
                    principal = true,
                    habilitada = !enviando && correo.contains('@'),
                    modifier = Modifier.padding(top = 10.dp),
                )
            }
            Nube.Estado.Codigo -> {
                Text(
                    "Te mandamos un código de 6 cifras a ${nube.correo}. Si no llega en un minuto, revisa la carpeta de spam.",
                    style = Tipos.Secundario,
                    modifier = Modifier.padding(top = 6.dp, bottom = 10.dp),
                )
                Etiqueta("Código", Modifier.padding(bottom = 6.dp))
                Campo(codigo, { codigo = it.filter { c -> c.isDigit() }.take(8) }, KeyboardType.Number, "Código")
                FlowRow(
                    Modifier.padding(top = 10.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp),
                ) {
                    Tecla(
                        if (enviando) "Entrando…" else "Entrar",
                        { conEspera { nube.entrar(codigo) } },
                        principal = true,
                        habilitada = !enviando && codigo.length >= 6,
                    )
                    Tecla("Usar otro correo", { nube.usarOtroCorreo() })
                }
            }
            Nube.Estado.Dentro -> {
                Text("Conectado como ${nube.correo ?: "tu cuenta"}", style = Tipos.Texto, modifier = Modifier.padding(top = 6.dp))
                val ultima = nube.ultima
                Text(
                    when {
                        nube.sincronizando -> "Sincronizando tus piezas…"
                        ultima != null -> "Última sincronización: ${DateFormat.getDateTimeInstance(DateFormat.SHORT, DateFormat.SHORT).format(Date(ultima))}" +
                            (nube.resumen?.let { " · $it" } ?: "") + "."
                        else -> "Todavía no se sincroniza."
                    },
                    style = Tipos.Secundario,
                    modifier = Modifier.padding(top = 4.dp, bottom = 10.dp),
                )
                FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Tecla("Sincronizar ahora", { alcance.launch { nube.sincronizar() } }, habilitada = !nube.sincronizando)
                    Tecla("Cerrar sesión", { nube.salir() })
                }
                Text(
                    "Al cerrar sesión, tus piezas se quedan en el celular y en la nube.",
                    style = Tipos.Secundario,
                    modifier = Modifier.padding(top = 8.dp),
                )
            }
        }
        nube.error?.let {
            Text(
                it,
                style = Tipos.Texto,
                modifier = Modifier
                    .padding(top = 10.dp)
                    .fillMaxWidth()
                    .background(C3.PanelAlto)
                    .border(1.dp, C3.Grabacion, RoundedCornerShape(4.dp))
                    .padding(10.dp),
            )
        }
    }
}

@Composable
private fun Campo(valor: String, alCambiar: (String) -> Unit, tipo: KeyboardType, nombre: String) {
    BasicTextField(
        valor,
        alCambiar,
        singleLine = true,
        textStyle = Tipos.Texto,
        cursorBrush = SolidColor(C3.Ambar),
        keyboardOptions = KeyboardOptions(keyboardType = tipo),
        modifier = Modifier
            .fillMaxWidth()
            .semantics { contentDescription = nombre }
            .clip(RoundedCornerShape(4.dp))
            .background(C3.Carbon)
            .border(1.dp, C3.Ambar, RoundedCornerShape(4.dp))
            .padding(12.dp),
    )
}
