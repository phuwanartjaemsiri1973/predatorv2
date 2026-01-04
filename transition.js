window.onload = () => {
document.body.style.opacity = 0;
setTimeout(() => {
document.body.style.transition = "opacity 0.8s";
document.body.style.opacity = 1;
}, 100);
};

// ===== Reveal Animation เมื่อเลื่อนลง =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // ===== Reveal Animation =====
const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.25 });

document.querySelectorAll('.reveal-left, .reveal-right')
    .forEach(el => obs.observe(el));

    const reveals = document.querySelectorAll(".reveal");

function reveal() {
    reveals.forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", reveal);
reveal();
