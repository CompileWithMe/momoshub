function toggleMenu() {
    document.querySelector(".nav-links").classList.toggle("active");
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

// Navbar shadow on scroll
window.addEventListener("scroll", function() {
    document.querySelector(".navbar").classList.toggle(
        "scrolled",
        window.scrollY > 50
    );
});

// Reveal animation
function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Customer review slider drag (optional)
const slider = document.querySelector('.review-slider');
let isDown = false, startX, scrollLeft;
slider?.addEventListener('mousedown', (e)=>{
    isDown = true;
    slider.classList.add('active');
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});
slider?.addEventListener('mouseleave', ()=> { isDown = false; slider.classList.remove('active'); });
slider?.addEventListener('mouseup', ()=> { isDown = false; slider.classList.remove('active'); });
slider?.addEventListener('mousemove', (e)=>{
    if(!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2;
    slider.scrollLeft = scrollLeft - walk;
});