const boutonTheme = document.querySelector("#theme");

function appliquerTheme(clair) {
    document.body.classList.toggle("light", clair);
    if (boutonTheme) {
        boutonTheme.textContent = clair ? "Mode sombre" : "Mode clair";
        boutonTheme.setAttribute("aria-pressed", clair);
    }
}

if (boutonTheme) {
    boutonTheme.addEventListener("click", () => {
        const clair = !document.body.classList.contains("light");
        appliquerTheme(clair);
        localStorage.setItem("theme", clair ? "light" : "dark");
    });
}

const formulaire = document.querySelector("form");

if (formulaire) {
    formulaire.addEventListener("submit", function(event) {
        event.preventDefault();
        formulaire.reset();
    });
}

const burger = document.querySelector("#burger");

const menu = document.querySelector("#menu");

burger.addEventListener("click", () => menu.classList.toggle("ouverte"));

const bouton = document.querySelector("#theme");
const themeEnregistre = localStorage.getItem("theme");

if (themeEnregistre === "dark") {
    document.body.classList.add("dark");
}

bouton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const theme = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", theme);
});

const swiper = new Swiper(".swiper", {
    effect: "fade",
    speed: 700,
    loop: true,
    pagination: { el: ".swiper-pagination", clickable: true },
    navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
    keyboard: { enabled: true }
});