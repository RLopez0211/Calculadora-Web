function showInputs(shape) {
    document.getElementById('input-base').style.display = 'block';  // Mostrar siempre el input de base
    if (shape === 'cuadrado') {
        document.getElementById('altura-wrapper').style.display = 'none';  // Ocultar el input y la etiqueta de altura si es cuadrado
    } else {
        document.getElementById('altura-wrapper').style.display = 'block';  // Mostrar el input y la etiqueta de altura en los demás casos
    }
}

function calcularArea() {
    const shape = document.querySelector('input[name="shape"]:checked')?.value;
    const base = parseFloat(document.getElementById('input-base').value);
    const altura = parseFloat(document.getElementById('input-altura').value);
    let area = 0;

    if (!shape) {
        alert('Por favor, seleccione una figura.');
        return;
    }

    // Verificar si los valores son números válidos
    if (isNaN(base) || (shape !== 'cuadrado' && isNaN(altura))) {
        alert('Por favor, ingrese valores válidos para la base y la altura.');
        return;
    }

    // Verificar si los valores son negativos
    if (base < 0 || (shape !== 'cuadrado' && altura < 0)) {
        alert('La base y la altura no pueden ser negativas.');
        return;
    }

    if (shape === 'cuadrado') {
        area = base * base;
    } else if (shape === 'rectangulo' || shape === 'paralelogramo') {
        area = base * altura;
    } else if (shape === 'triangulo') {
        area = 0.5 * base * altura;
    }

    document.getElementById('ans').textContent = area.toFixed(2);
}