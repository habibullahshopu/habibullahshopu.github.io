
/* ==========================
   MOBILE NAVBAR
========================== */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        if (navLinks.classList.contains("active")) {
            menuBtn.textContent = "✕";
        } else {
            menuBtn.textContent = "☰";
        }

    });

    navLinks.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");
            menuBtn.textContent = "☰";

        });

    });

}


/* ==========================
   TYPING ANIMATION
========================== */

const typingText = document.getElementById("typingText");

const words = [
    ".NET Developer",
    "Software Engineer",
    "AI Enthusiast",
    "Backend Developer",
    "Data Science Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentWord = words[wordIndex];

    typingText.textContent = currentWord.substring(0, charIndex);

    if (!deleting) {

        charIndex++;

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1300);
            return;

        }

    } else {

        charIndex--;

        if (charIndex < 0) {

            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            charIndex = 0;

        }

    }

    setTimeout(typeEffect, deleting ? 45 : 100);

}

if (typingText) {
    typeEffect();
}

/* ==========================
   ABOUT SECTION SCROLL REVEAL
========================== */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    function(entries, observer) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function(element) {
    revealObserver.observe(element);
});

/* ==========================
   GLASS NAVBAR SCROLL EFFECT
========================== */

const portfolioNavbar = document.querySelector(".navbar");

function handlePortfolioNavbarScroll() {

    if (!portfolioNavbar) return;

    if (window.scrollY > 20) {

        portfolioNavbar.classList.add("scrolled");

    } else {

        portfolioNavbar.classList.remove("scrolled");

    }

}

// Detect page scrolling

window.addEventListener(
    "scroll",
    handlePortfolioNavbarScroll,
    { passive: true }
);

// Set initial navbar state

handlePortfolioNavbarScroll();

/* ==========================
   ACTIVE SECTION NAVIGATION
========================== */

const sectionNavLinks = document.querySelectorAll(
    '.navbar .nav-links a[href^="#"]'
);

const portfolioSections = document.querySelectorAll(
    'section[id]'
);

const sectionObserver = new IntersectionObserver(

    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                sectionNavLinks.forEach(function(link) {

                    const linkTarget = link.getAttribute("href");

                    link.classList.toggle(
                        "active",
                        linkTarget === "#" + currentId
                    );

                });

            }

        });

    },

    {
        root: null,
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0
    }

);


// Observe every main section

portfolioSections.forEach(function(section) {

    sectionObserver.observe(section);

});
