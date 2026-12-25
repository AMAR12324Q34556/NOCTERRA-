

// NOCTERRA CUSTOM CURSOR

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

    const cursor = document.createElement("div");
    cursor.className = "custom-cursor";

    const ring = document.createElement("div");
    ring.className = "cursor-ring";

    document.body.appendChild(cursor);
    document.body.appendChild(ring);

    let lastParticle = 0;

    document.addEventListener("pointermove", (e) => {

        const x = e.clientX;
        const y = e.clientY;

        cursor.style.left = x + "px";
        cursor.style.top = y + "px";
        ring.style.left = x + "px";
        ring.style.top = y + "px";

        

        const now = Date.now();

        if (now - lastParticle > 35) {

            const particle = document.createElement("div");
            particle.className = "cursor-particle";

            particle.style.left = (x + Math.random() * 8 - 4) + "px";
            particle.style.top = (y + Math.random() * 8 - 4) + "px";

            document.body.appendChild(particle);

            particle.addEventListener("animationend", () => {
                particle.remove();
            });

            lastParticle = now;
        }
    });
        document.addEventListener("click", () => {
        ring.classList.remove("clicking");

        void ring.offsetWidth;

        ring.classList.add("clicking");
    });
    document.querySelectorAll("a, button").forEach((element) => {

        element.addEventListener("mouseenter", () => {
            ring.classList.add("hovering");
        });

        element.addEventListener("mouseleave", () => {
            ring.classList.remove("hovering");
        });

    }); 

}

// ACTIVE SECTION HIGHLIGHTING

const sections = document.querySelectorAll(
    "#home, #community, #games, #admins, #partnerships"
);

const navLinks = document.querySelectorAll("header nav a");

function highlightNavigation() {
    let current = "home";

    sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 150) {
            current = section.id;
        }
    });

    if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
    ) {
        current = "partnerships";
    }

    navLinks.forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + current
        );
    });
}

window.addEventListener("scroll", highlightNavigation);
window.addEventListener("resize", highlightNavigation);

highlightNavigation();


// NOCTERRA AI LOADING SYSTEM

const aiLoader = document.getElementById("ai-loader");
const aiBar = document.getElementById("ai-progress-bar");
const aiPercentage = document.getElementById("ai-percentage");
const aiMessage = document.getElementById("ai-message");

let aiProgress = 0;

const aiInterval = setInterval(() => {
    aiProgress++;

    aiBar.style.width = aiProgress + "%";
    aiPercentage.textContent = aiProgress + "%";

    if (aiProgress < 20) {
        aiMessage.textContent = "INITIALIZING CORE...";
    } else if (aiProgress < 40) {
        aiMessage.textContent = "ESTABLISHING CONNECTION...";
    } else if (aiProgress < 60) {
        aiMessage.textContent = "LOADING COMMUNITY DATA...";
    } else if (aiProgress < 80) {
        aiMessage.textContent = "ACTIVATING INTERFACE...";
    } else if (aiProgress < 100) {
        aiMessage.textContent = "ACCESS GRANTED...";
    }

    if (aiProgress >= 100) {
        clearInterval(aiInterval);

        aiMessage.textContent = "WELCOME TO NOCTERRA";

        setTimeout(() => {
            aiLoader.classList.add("hidden");
        }, 700);
    }
}, 30);

// NOCTERRA MOBILE MENU

(() => {
    const menuToggle = document.querySelector(".mobile-menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");

    if (!menuToggle || !mobileNav) return;

    function closeMenu() {
        mobileNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMenu();
    });
})();