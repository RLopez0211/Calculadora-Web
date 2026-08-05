function Calcular(){
    const GradosI = document.getElementById('Grados');
    const TipoCI = document.getElementById('TipoC');
    let Ans = 0;

    const G = parseFloat(GradosI.value);

    if (isNaN(G)) {
        alert('Por favor, ingrese un valor válido');
        return;
    }

    if (TipoCI.value === 'c_to_f') {
        Ans = (9/5 * G) + 32;
    } else if (TipoCI.value === 'f_to_c') {
        Ans = (G - 32) * 5/9;
    }

    document.getElementById('Ans').textContent = Ans.toFixed(2);
}

function Limpiar(){
    document.getElementById('Grados').value = "";
    document.getElementById('Ans').textContent = "";
}