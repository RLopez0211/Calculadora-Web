function Calcular(){
    const RadioI = document.getElementById('Rd');
    const AreaI = document.getElementById('Ar');
    const DiametroI = document.getElementById('Dm');
    const CircunferenciaI = document.getElementById('Cf');

    const Radio = parseFloat(RadioI.value);
    const Area = parseFloat(AreaI.value);
    const Diametro =  parseFloat(DiametroI.value);
    const Circunferencia = parseFloat(CircunferenciaI.value);

   
    // Verificar si los valores son negativos
    if (Radio < 0 || Area < 0 || Diametro < 0 || Circunferencia < 0) {
        alert('Los valores no pueden ser negativos.');
        return;
    }

    if(Radio){
        DiametroI.value = (Radio*2).toFixed(2);
        AreaI.value = (Math.PI * Math.pow(Radio, 2)).toFixed(2);
        CircunferenciaI.value = (2 * Math.PI * Radio).toFixed(2);
    } else if (Area){
        RadioI.value = (Math.sqrt(Area / Math.PI)).toFixed(2);
        DiametroI.value = (2 * Math.sqrt(Area / Math.PI)).toFixed(2);
        CircunferenciaI.value = (2 * Math.PI * Math.sqrt(Area / Math.PI)).toFixed(2);
    }else if(Diametro){
        RadioI.value = (Diametro / 2).toFixed(2);
        AreaI.value = (Math.PI * Math.pow(Diametro / 2, 2)).toFixed(2);
        CircunferenciaI.value = (Math.PI * Diametro).toFixed(2);
    }else if (Circunferencia) {
        RadioI.value = (Circunferencia / (2 * Math.PI)).toFixed(2);
        DiametroI.value = (Circunferencia / Math.PI).toFixed(2);
        AreaI.value = (Math.pow(Circunferencia / (2 * Math.PI), 2) * Math.PI).toFixed(2);
    } else {
        alert('Por favor, ingrese un valor en uno de los campos.');
    }
}

function Limpiar(){
    document.getElementById('Rd').value = "";
    document.getElementById('Ar').value = "";
    document.getElementById('Dm').value = "";
    document.getElementById('Cf').value = "";
}