
/* =================================
   ADITYA PANDIT - PORTFOLIO
   INTERACTIVE EFFECTS
================================= */

// Header background on scroll
const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// Subtle mouse movement on profile photo
const heroVisual = document.querySelector(".hero-visual");
const photoFrame = document.querySelector(".photo-frame");

if (heroVisual && photoFrame) {
    heroVisual.addEventListener("mousemove", (event) => {
        const rect = heroVisual.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        photoFrame.style.transform =
            `perspective(900px) rotateY(${x * 15}deg) rotateX(${-y * 15}deg) scale(1.03)`;
    });

    heroVisual.addEventListener("mouseleave", () => {
        console.log("Mouse is moving!");
        photoFrame.style.transform =
            "perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)";
    });
}

// Reveal elements when scrolling
const revealElements = document.querySelectorAll(
    ".intro-strip, .site-footer"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach((element) => {
        element.classList.add("reveal");
        observer.observe(element);
    });
}
