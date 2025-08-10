document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("exploreBtn");
    const aboutSection = document.getElementById("about");

    btn.addEventListener("click", () => {
        aboutSection.scrollIntoView({ behavior: "smooth" });
    });
});
