
// PAGE NAVIGATION
const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll(".nav-link");
const allPageLinks = document.querySelectorAll('a[href^="#"]');

function showPage() {
    let pageId = window.location.hash.replace("#", "");

    if (!pageId) {
        pageId = "home";
    }

    const selectedPage = document.getElementById(pageId);

    if (!selectedPage || !selectedPage.classList.contains("page")) {
        pageId = "home";
    }

    pages.forEach(page => {
        page.classList.remove("active-page");
    });

    document.getElementById(pageId).classList.add("active-page");

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + pageId) {
            link.classList.add("active");
        }
    });

    document.getElementById("navLinks").classList.remove("show");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

window.addEventListener("hashchange", showPage);
window.addEventListener("DOMContentLoaded", showPage);


// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navLinksContainer = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinksContainer.classList.toggle("show");
});


// MENU CATEGORY FILTER
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        const category = button.dataset.category;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        menuCards.forEach(card => {
            if (
                category === "all" ||
                card.dataset.category === category
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});


// CONTACT FORM DEMO
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    formMessage.textContent =
        "Thank you! Your message has been received in this demo.";

    contactForm.reset();
});
