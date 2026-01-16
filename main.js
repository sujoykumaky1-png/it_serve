/* SCROLL ANIMATION */
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".animate").forEach(el => observer.observe(el));

/* PARALLAX */
window.addEventListener("scroll", () => {
    document.querySelectorAll(".parallax").forEach(section => {
        section.style.backgroundPositionY =
            -(window.scrollY * 0.3) + "px";
    });
});

/* CUSTOM CURSOR */
const cursor = document.querySelector(".cursor");
const dot = document.querySelector(".cursor-dot");

document.addEventListener("mousemove", e => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
    dot.style.left = e.clientX + "px";
    dot.style.top = e.clientY + "px";
});

document.querySelectorAll("button, a").forEach(el => {
    el.addEventListener("mouseenter", () => {
        cursor.style.transform = "scale(1.6)";
    });
    el.addEventListener("mouseleave", () => {
        cursor.style.transform = "scale(1)";
    });
});
