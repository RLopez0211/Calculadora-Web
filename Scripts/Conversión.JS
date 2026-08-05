function Convertir() {
    const CantidadI = document.getElementById('Cantidad');
    const TasaCI = document.getElementById('TasaC');
    const TipoCI = document.getElementById('TipoC');
    let Ans = document.getElementById('Ans');

    const Monto = parseFloat(CantidadI.value);
    const Tasa = parseFloat(TasaCI.value);

    // Verificar si los valores son números válidos
    if (isNaN(Monto) || isNaN(Tasa)) {
        alert('Por favor, ingrese valores válidos para la cantidad y la tasa de cambio.');
        return;
    }

    // Verificar si los valores son negativos
    if (Monto < 0 || Tasa < 0) {
        alert('La cantidad y la tasa de cambio no pueden ser negativas.');
        return;
    }

    // Realizar la conversión según el tipo seleccionado
    if (TipoCI.value === 'c_to_d') {
        Ans = Monto / Tasa;
    } else if (TipoCI.value === 'd_to_c') {
        Ans = Monto * Tasa;
    }

    // Mostrar el resultado con dos decimales
    document.getElementById('Ans').textContent = Ans.toFixed(2);
}

function Limpiar(){
    document.getElementById('Cantidad').value = "";
    document.getElementById('TasaC').value = "";
    document.getElementById('TipoC').value = "";
    document.getElementById('Ans').textContent = "";
}