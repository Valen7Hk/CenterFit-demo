/* ================= BOTÓN SCROLL ================= */

const scrollBtn = document.getElementById("scrollTopBtn");

if (scrollBtn) {

    window.addEventListener("scroll", function () {
        if (document.documentElement.scrollTop > 300) {
            scrollBtn.style.display = "block";
        } else {
            scrollBtn.style.display = "none";
        }
    });

    scrollBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

}


/* ================= ANIMACIÓN SCROLL ================= */

const faders = document.querySelectorAll(".fade-in");

if (faders.length > 0) {

    const appearOnScroll = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            });
        },
        { threshold: 0.2 }
    );

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

}


/* ================= MENU HAMBURGUESA ================= */

const hamburger = document.getElementById("hamburger");

if (hamburger) {

    hamburger.addEventListener("click", () => {

        const header = hamburger.closest(".header");
        const navMenu = header.querySelector("ul");

        navMenu.classList.toggle("active");

    });

}