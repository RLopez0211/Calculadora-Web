function ResolverEc() {
    let a = Number(document.getElementById('na').value);
    let b = Number(document.getElementById('nb').value);
    let c = Number(document.getElementById('nc').value);
    let discriminante = (b * b) - (4 * a * c);
    
    if (a === 0) {
        document.getElementById('Ans').innerHTML = "El valor de a no puede ser 0.";
    } else if (discriminante < 0) {
        document.getElementById('Ans').innerHTML = "La ecuación no posee soluciones reales.";
    } else {
        let sqrtDiscriminante = Math.sqrt(discriminante);
        let ans1 = (-b + sqrtDiscriminante) / (2 * a);
        let ans2 = (-b - sqrtDiscriminante) / (2 * a);

        document.getElementById('Ans').innerHTML = `La solución es X1= ${ans1}, X2= ${ans2}`;
    }
}

function Limpiar(){
    document.getElementById('na').value = "";
    document.getElementById('nb').value = "";
    document.getElementById('nc').value = "";
}