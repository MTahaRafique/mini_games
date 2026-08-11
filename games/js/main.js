

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.querySelector(".theme-icon");



function updateThemeIcon() {
    if (document.body.classList.contains("light-theme")) {
        themeIcon.textContent = "☀️";
        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );
        themeToggle.setAttribute(
            "title",
            "Switch to dark mode"
        );
    } else {
        themeIcon.textContent = "🌙";
        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );
        themeToggle.setAttribute(
            "title",
            "Switch to light mode"
        );
    }
}



function loadTheme() {

    const savedTheme = localStorage.getItem("gameverse-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
    } else {
        document.body.classList.remove("light-theme");
    }

    updateThemeIcon();
}

loadTheme();


if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const isLightMode =
            document.body.classList.contains("light-theme");

        localStorage.setItem(
            "gameverse-theme",
            isLightMode ? "light" : "dark"
        );

        updateThemeIcon();

    });

}



const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});



const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        const href = link.getAttribute("href");

        if (href === `#${currentSection}`) {
            link.classList.add("active");
        }

    });

});



const gameCards = document.querySelectorAll(".game-card");

const cardObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry, index) => {

            if (entry.isIntersecting) {

                entry.target.style.animation =
                    `cardReveal 0.6s ease ${index * 0.08}s both`;

                observer.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.12
    }
);


gameCards.forEach(card => {
    cardObserver.observe(card);
});



const cardAnimationStyle = document.createElement("style");

cardAnimationStyle.textContent = `
    @keyframes cardReveal {
        from {
            opacity: 0;
            transform: translateY(30px);
        }

        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

document.head.appendChild(cardAnimationStyle);



const buttons = document.querySelectorAll(
    ".primary-btn, .secondary-btn, .play-btn"
);

buttons.forEach(button => {

    button.addEventListener("click", function (event) {

        const ripple = document.createElement("span");

        const rect = button.getBoundingClientRect();

        const size = Math.max(
            rect.width,
            rect.height
        );

        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;

        ripple.style.left =
            `${event.clientX - rect.left - size / 2}px`;

        ripple.style.top =
            `${event.clientY - rect.top - size / 2}px`;

        ripple.classList.add("ripple");

        button.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);

    });

});



const rippleStyle = document.createElement("style");

rippleStyle.textContent = `
    .primary-btn,
    .secondary-btn,
    .play-btn {
        position: relative;
        overflow: hidden;
    }

    .ripple {
        position: absolute;

        border-radius: 50%;

        background: rgba(255, 255, 255, 0.25);

        transform: scale(0);

        animation: rippleEffect 0.6s linear;

        pointer-events: none;
    }

    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;

document.head.appendChild(rippleStyle);




const floatingIcons =
    document.querySelectorAll(".floating-game-icon");

window.addEventListener("mousemove", event => {

    const mouseX =
        (event.clientX / window.innerWidth - 0.5) * 2;

    const mouseY =
        (event.clientY / window.innerHeight - 0.5) * 2;

    floatingIcons.forEach((icon, index) => {

        const strength = (index + 1) * 3;

        icon.style.transform =
            `translate(
                ${mouseX * strength}px,
                ${mouseY * strength}px
            )`;

    });

});



function checkMobile() {

    if (window.innerWidth <= 650) {

        floatingIcons.forEach(icon => {
            icon.style.transform = "";
        });

    }

}

window.addEventListener("resize", checkMobile);

checkMobile();



window.addEventListener("load", () => {

    document.body.classList.add("page-loaded");

});


console.log(
    "%c🎮 GameVerse",
    "font-size: 24px; font-weight: bold; color: #7c5cff;"
);

console.log(
    "%cPlay. Challenge. Enjoy.",
    "font-size: 13px; color: #22d3ee;"
);