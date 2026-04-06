const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let t = 0;

function dibujar() {
    const A = document.getElementById("amplitud").value;
    const w = document.getElementById("frecuencia").value;
    const k = document.getElementById("noLineal").value;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();

    for (let x = 0; x < canvas.width; x++) {
        let tiempo = t + x * 0.02;

        // Oscilador no lineal
        let y = A * Math.sin(w * tiempo) + k * Math.pow(Math.sin(w * tiempo), 3) * 200;

        let posY = canvas.height / 2 + y;

        if (x === 0) ctx.moveTo(x, posY);
        else ctx.lineTo(x, posY);
    }

    ctx.strokeStyle = "#4da6ff";
    ctx.lineWidth = 2;
    ctx.stroke();

    t += 1;
    requestAnimationFrame(dibujar);
}

dibujar();
