// =============================
// EFEITO HEADER AO ROLAR
// =============================
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    header.classList.toggle("scrolled", window.scrollY > 50);
});

// =============================
// ANIMAÇÃO DOS CARDS AO ROLAR
// =============================
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

cards.forEach(card => {
    observer.observe(card);
});

// =============================
// VALIDAÇÃO SIMPLES FORMULÁRIO
// =============================
const form = document.querySelector("form");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const inputs = form.querySelectorAll("input");
    let valid = true;

    inputs.forEach(input => {
        if(input.value.trim() === ""){
            valid = false;
            input.style.border = "1px solid red";
        } else {
            input.style.border = "1px solid #ddd";
        }
    });

    if(valid){
        alert("Mensagem enviada com sucesso! Em breve entraremos em contato.");
        form.reset();
    } else {
        alert("Por favor, preencha todos os campos obrigatórios.");
    }
});

// =============================
// SCROLL SUAVE
// =============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});