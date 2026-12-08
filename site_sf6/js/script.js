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

const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");

if (burger && menu) {
    burger.addEventListener("click", () => menu.classList.toggle("ouverte"));
}