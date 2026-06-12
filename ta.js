// =========================
// CARDS APARECENDO
// =========================
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("mostrar");
        }
    });
}, { threshold: 0.2 });

cards.forEach((card) => observer.observe(card));


// =========================
// CHUVA DE CORAÇÕES
// =========================
const EMOJIS = ["❤️", "💖", "💗", "💕", "🩷", "💝", "🌸"];

function criarCoracao() {
    const coracao = document.createElement("div");
    coracao.classList.add("coracao");
    coracao.innerHTML = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    coracao.style.left = Math.random() * 100 + "vw";
    coracao.style.bottom = "-50px";
    coracao.style.fontSize = (Math.random() * 16 + 14) + "px";
    const dur = Math.random() * 4 + 5;
    coracao.style.animationDuration = dur + "s";
    document.body.appendChild(coracao);
    setTimeout(() => coracao.remove(), dur * 1000);
}

setInterval(criarCoracao, 480);


// =========================
// BOTÃO PRÓXIMA PÁGINA
// =========================
function irMiniGame() {
    window.location.href = "jogos.html";
}


// =========================
// TÍTULO BRILHO SUAVE
// =========================
const titulo = document.querySelector(".hero h1");
let mostrarBrilho = true;

setInterval(() => {
    titulo.style.transform = mostrarBrilho ? "scale(1.03)" : "scale(1)";
    mostrarBrilho = !mostrarBrilho;
}, 1500);


// =========================
// EFEITO NA FOTO
// =========================
const foto = document.querySelector(".foto");
if (foto) {
    foto.addEventListener("click", () => {
        foto.style.transform = "scale(1.06)";
        // Dispara mini chuva de corações ao clicar
        for (let i = 0; i < 5; i++) setTimeout(criarCoracao, i * 80);
        setTimeout(() => { foto.style.transform = "scale(1)"; }, 350);
    });
}


// =========================
// SCROLL SUAVE NOS CARDS
// =========================
// Stagger: cada card aparece levemente depois do anterior
cards.forEach((card, i) => {
    card.style.transitionDelay = (i * 0.04) + "s";
});