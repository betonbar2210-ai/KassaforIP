// Header scroll effect
window.addEventListener("scroll", function() {
    var header = document.querySelector(".header");
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// Mobile menu toggle
document.getElementById("burger").addEventListener("click", function() {
    var nav = document.getElementById("nav");
    nav.classList.toggle("open");
});

// Close mobile menu on link click
document.querySelectorAll(".nav a").forEach(function(link) {
    link.addEventListener("click", function() {
        document.getElementById("nav").classList.remove("open");
    });
});

// Fade-in on scroll
var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll(".feature-card, .instruction-card, .pricing-card, .screenshot-img").forEach(function(el) {
    el.classList.add("fade-in");
    observer.observe(el);
});

// Contact form — письмо через почтовый клиент.
// EmailJS убран: без настоящих ключей форма только показывала ошибку.
// mailto работает на любом хостинге и не требует внешних сервисов.
(function() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", function(e) {
        e.preventDefault();
        var name = form.querySelector('[name="name"]').value.trim();
        var email = form.querySelector('[name="email"]').value.trim();
        var message = form.querySelector('[name="message"]').value.trim();

        var subject = encodeURIComponent("Заявка с сайта «Касса Онлайн»");
        var body = encodeURIComponent(
            "Имя: " + name + "\n" +
            "Email: " + email + "\n\n" +
            message
        );
        window.location.href = "mailto:betonbar@bk.ru?subject=" + subject + "&body=" + body;
    });
})();
(function() {
    var lightbox = document.getElementById("lightbox");
    var lightboxImg = document.getElementById("lightbox-img");
    var lightboxCaption = document.getElementById("lightbox-caption");
    var links = document.querySelectorAll(".screenshot-link");
    var currentIndex = 0;

    function openLightbox(index) {
        currentIndex = index;
        var link = links[index];
        lightboxImg.src = link.getAttribute("href");
        lightboxImg.alt = link.querySelector("img").alt;
        lightboxCaption.textContent = link.getAttribute("data-caption") || "";
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
    }

    function navigate(direction) {
        currentIndex = (currentIndex + direction + links.length) % links.length;
        openLightbox(currentIndex);
    }

    links.forEach(function(link, index) {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            openLightbox(index);
        });
    });

    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev").addEventListener("click", function() { navigate(-1); });
    document.getElementById("lightbox-next").addEventListener("click", function() { navigate(1); });

    lightbox.addEventListener("click", function(e) {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function(e) {
        if (!lightbox.classList.contains("active")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") navigate(-1);
        if (e.key === "ArrowRight") navigate(1);
    });
})();