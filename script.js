
function iniciarHistoria() {
    const musica = document.getElementById("miCancion");

    musica.currentTime = 65;

    musica.play().catch(() => {
        console.log("No se pudo iniciar la música.");
    });

    document.getElementById("historia").scrollIntoView({
        behavior: "smooth"
    });
}

function mostrarMensaje() {
    const mensaje = document.getElementById("mensaje");

    mensaje.style.display = "block";

    mensaje.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function crearCorazon() {
    const corazon = document.createElement("div");

    corazon.className = "corazon";
    corazon.innerHTML = "♥";

    corazon.style.left = Math.random() * 100 + "vw";

    corazon.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    document.body.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 10000);
}

setInterval(crearCorazon, 900);
