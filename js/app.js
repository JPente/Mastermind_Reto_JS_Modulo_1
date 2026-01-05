// Constantes y elementos
const MonedaA = document.getElementById('moneda')
const MonedaB = document.getElementById('monedab')
const cantidadInput = document.getElementById('cantidad')
const botonConvertir = document.getElementById('botonconvertir')

// Tipos de cambio (minimales, ajustables)
const rates = {
    euro: { euro: 1, dolar: 1.1, libra: 0.9 },
    dolar: { dolar: 1, euro: 0.91, libra: 0.82 },
    libra: { libra: 1, dolar: 1.22, euro: 1.11 }
}

function validarCantidad() {
    const raw = cantidadInput.value.trim()
    if (raw.length === 0) {
        alert('¡El campo no puede estar vacío!')
        cantidadInput.focus()
        return null
    }
    const num = parseFloat(raw)
    if (isNaN(num)) {
        alert('¡Debes introducir un valor numérico!')
        cantidadInput.focus()
        return null
    }
    if (num <= 0) {
        alert('¡La cantidad debe ser mayor que cero!')
        cantidadInput.focus()
        return null
    }
    return num
}

function ConvertirMonedas() {
    const valor = validarCantidad()
    if (valor === null) return

    const from = MonedaA.value
    const to = MonedaB.value
    const rate = rates[from] && rates[from][to]
    if (typeof rate !== 'number') {
        alert('Tipo de cambio no disponible')
        return
    }

    const converted = (valor * rate).toFixed(2)
    console.log('Conversión: ' + converted + ' -> ' + to)
}

// Eventos
botonConvertir.addEventListener('click', ConvertirMonedas)
cantidadInput.addEventListener('input', () => { /* opcional: comportamiento al cambiar cantidad */ })
