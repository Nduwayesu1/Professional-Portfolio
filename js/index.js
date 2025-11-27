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
        if (navBar.classList.contains("show")) {
            navBar.classList.remove("show");
        }
    });
});

// ===========================
// DARK/LIGHT MODE TOGGLE
// ===========================
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const body = document.body;

// Load saved theme from localStorage
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    body.classList.add("dark-mode");
    themeIcon.src = "image/sun.jpg"; // sun icon for dark mode
} else {
    themeIcon.src = "image/moon."; // moon icon for light mode
}

// Toggle theme on button click
themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        themeIcon.src = "image/moon.jpg";
    } else {
        localStorage.setItem("theme", "light");
        themeIcon.src = "image/sun.jpg";
    }

    // Optional: Close mobile nav if open when toggling theme
    if (navBar.classList.contains("show")) {
        navBar.classList.remove("show");
    }
});
