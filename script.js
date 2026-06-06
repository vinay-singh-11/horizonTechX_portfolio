// ==========================
// Typing Animation
// ==========================

const typing = document.getElementById("typing");

if (typing) {

    const words = [
        "BCA Final Year Student",
        "Frontend Developer",
        "Web Designer",
        "React Developer",
        "Android Developer"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {

        let currentWord = words[wordIndex];

        if (!isDeleting) {

            typing.textContent =
                currentWord.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentWord.length) {

                isDeleting = true;

                setTimeout(typeEffect, 1500);

                return;
            }

        } else {

            typing.textContent =
                currentWord.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {

                isDeleting = false;

                wordIndex++;

                if (wordIndex >= words.length) {
                    wordIndex = 0;
                }
            }
        }

        setTimeout(
            typeEffect,
            isDeleting ? 60 : 120
        );
    }

    typeEffect();
}

// ==========================
// Theme Toggle
// ==========================

const themeBtn =
    document.getElementById("themeBtn");

if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        if (
            document.body.classList.contains(
                "light-mode"
            )
        ) {

            themeBtn.textContent = "☀️";

        } else {

            themeBtn.textContent = "🌙";
        }
    });
}

// ==========================
// Back To Top Button
// ==========================

const topBtn =
    document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {

            topBtn.style.display = "block";

        } else {

            topBtn.style.display = "none";
        }
    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}

// ==========================
// Contact Form
// ==========================

const form =
    document.querySelector(".contact-form");

if (form) {

    form.addEventListener("submit", (e) => {

        e.preventDefault();

        alert(
            "Thank you! Your message has been submitted."
        );

        form.reset();
    });
}

// ==========================
// Smooth Navbar Links
// ==========================

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target =
            document.querySelector(
                this.getAttribute("href")
            );

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});

// ==========================
// Scroll Animation
// ==========================

const revealElements =
document.querySelectorAll(
'.skill-card, .project-card, .education-card'
);

function reveal() {

    revealElements.forEach(item => {

        const top =
            item.getBoundingClientRect().top;

        const height =
            window.innerHeight;

        if (top < height - 100) {

            item.style.opacity = "1";

            item.style.transform =
                "translateY(0)";
        }

    });

}

revealElements.forEach(item => {

    item.style.opacity = "0";

    item.style.transform =
        "translateY(40px)";

    item.style.transition =
        "all .6s ease";
});

window.addEventListener(
    "scroll",
    reveal
);

reveal();

// ==========================
// Current Year Footer
// ==========================

const footer =
document.querySelector("footer p");

if (footer) {

    footer.innerHTML =
    `© ${new Date().getFullYear()} Vinay Singh. All Rights Reserved.`;
}