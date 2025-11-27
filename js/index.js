// ===========================
// MOBILE HAMBURGER MENU TOGGLE
// ===========================
const hamburger = document.getElementById("hamburger");
const navBar = document.getElementById("navBar");

hamburger.addEventListener("click", () => {
    navBar.classList.toggle("show");
});

// Close mobile menu if any link is clicked
const navLinks = document.querySelectorAll(".nav-bar a");

navLinks.forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const targetId = this.getAttribute("href").slice(1);
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 70, // sticky header offset
                behavior: "smooth"
            });
        }

        // Close mobile nav if open
        navBar.classList.remove("show");
    });
});

// ===========================
// DARK/LIGHT MODE TOGGLE
// ===========================
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const body = document.body;

// Correct image paths (case-sensitive)
const moonIcon = "image/moon.jpg";
const sunIcon = "image/sun.jpg";

// Load saved theme from localStorage
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    body.classList.add("dark-mode");
    themeIcon.src = sunIcon; // sun icon shows to switch to light
} else {
    themeIcon.src = moonIcon; // moon icon shows to switch to dark
}

// Toggle theme on button click
themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        themeIcon.src = sunIcon; // show sun icon
    } else {
        localStorage.setItem("theme", "light");
        themeIcon.src = moonIcon; // show moon icon
    }

    // Close mobile nav if open
    navBar.classList.remove("show");
});
