const carrossel = document.getElementById("carrossel-produtos");
const slides = [...carrossel.querySelectorAll(".carousel-item")];
const reproducao = document.getElementById("reproducao");
const estado = document.getElementById("estado-carrossel");
let temporizador = null;

const componente = window.bootstrap?.Carousel.getOrCreateInstance(carrossel, {
    interval: false,
    ride: false
});

function anunciarSlide() {
    if (temporizador === null) {
        const atual = slides.findIndex((slide) => slide.classList.contains("active"));
        const nome = slides[atual].querySelector("a").textContent;
        estado.textContent = `${atual + 1} de ${slides.length}. ${nome}`;
    }
}

function mudarSlide(passo) {
    if (componente) {
        if (passo > 0) {
            componente.next();
        } else {
            componente.prev();
        }
        return;
    }

    const atual = slides.findIndex((slide) => slide.classList.contains("active"));
    const destino = (atual + passo + slides.length) % slides.length;
    slides[atual].classList.remove("active");
    slides[destino].classList.add("active");
    anunciarSlide();
}

function pausar() {
    clearInterval(temporizador);
    temporizador = null;
    reproducao.setAttribute("aria-pressed", "false");
}

reproducao.addEventListener("click", () => {
    if (temporizador !== null) {
        pausar();
    } else {
        temporizador = setInterval(() => mudarSlide(1), 5000);
        reproducao.setAttribute("aria-pressed", "true");
    }
});
document.getElementById("anterior").addEventListener("click", () => {
    pausar();
    mudarSlide(-1);
});
document.getElementById("proximo").addEventListener("click", () => {
    pausar();
    mudarSlide(1);
});
carrossel.addEventListener("slid.bs.carousel", anunciarSlide);
carrossel.addEventListener("focusin", pausar);
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        pausar();
    }
});
document.getElementById("controles-carrossel").hidden = false;
