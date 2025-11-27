// Select elements
const sidebar = document.querySelector(".sidebar");
const hamburgerBtn = document.getElementById("hamburgerBtn");
const overlay = document.getElementById("sidebarOverlay");

// Open / Close sidebar
hamburgerBtn.addEventListener("click", () => {
    sidebar.classList.toggle("show");
    overlay.classList.toggle("active");
});

// Close when clicking outside
overlay.addEventListener("click", () => {
    sidebar.classList.remove("show");
    overlay.classList.remove("active");
});

// Close sidebar on nav click (mobile only)
document.querySelectorAll(".menu a").forEach(link => {
    link.addEventListener("click", () => {
        if (window.innerWidth <= 900) {
            sidebar.classList.remove("show");
            overlay.classList.remove("active");
        }
    });
});
