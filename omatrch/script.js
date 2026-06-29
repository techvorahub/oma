/*==========================================================
    OMATECHVORA HUB LIMITED
    Premium JavaScript
==========================================================*/

// ================= MOBILE MENU =================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

if (menuBtn && navbar) {
    menuBtn.addEventListener("click", () => {
        navbar.classList.toggle("active");
    });
}

// ================= STICKY HEADER =================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
    if (header) {
        if (window.scrollY > 80) {
            header.style.background = "#071739";
            header.style.boxShadow = "0 10px 25px rgba(0,0,0,.25)";
        } else {
            header.style.background = "rgba(7,23,57,.95)";
            header.style.boxShadow = "none";
        }
    }
});

// ================= SCROLL TO TOP =================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (!topBtn) return;

    if (window.scrollY > 500) {
        topBtn.style.display = "flex";
    } else {
        topBtn.style.display = "none";
    }

});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// ================= ACTIVE NAVIGATION =================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

// ================= COUNTER ANIMATION =================

const counters = document.querySelectorAll(".counter");

const speed = 200;

counters.forEach(counter => {

    const target = parseInt(counter.innerText.replace(/\D/g, ""));

    let count = 0;

    const updateCounter = () => {

        count += Math.ceil(target / speed);

        if (count < target) {

            if (counter.innerText.includes("%")) {
                counter.innerText = count + "%";
            } else {
                counter.innerText = count + "+";
            }

            requestAnimationFrame(updateCounter);

        } else {

            if (counter.innerText.includes("%")) {
                counter.innerText = target + "%";
            } else {
                counter.innerText = target + "+";
            }

        }

    };

    updateCounter();

});

// ================= SCROLL REVEAL =================

const revealElements = document.querySelectorAll(
    ".course-card,.why-box,.stat-card,.about,.founder,.testimonial-card,.faq-item,.contact-container"
);

function reveal() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 120) {

            element.classList.add("show");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();

// ================= IMAGE HOVER =================

const images = document.querySelectorAll("img");

images.forEach(image => {

    image.addEventListener("mouseenter", () => {

        image.style.transform = "scale(1.03)";

    });

    image.addEventListener("mouseleave", () => {

        image.style.transform = "scale(1)";

    });

});

// ================= CONTACT FORM =================

// This works with FormSubmit.
// Do NOT use e.preventDefault().

const form = document.querySelector(".contact-form");

if (form) {

    form.addEventListener("submit", () => {

        alert(
            "🎉 Thank you for registering with Omatechvora Hub Limited.\n\nYour registration is being submitted."
        );

    });

}

// ================= BUTTON EFFECT =================

const buttons = document.querySelectorAll(".btn-primary,.btn-secondary");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-5px) scale(1.05)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0) scale(1)";

    });

});

console.log("🚀 Omatechvora Hub Website Loaded Successfully!");