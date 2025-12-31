// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});
const darkBtn = document.getElementById("darkToggle");

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});


const menu = document.querySelector(".menu");
const navbar = document.querySelector(".navbar");

menu.addEventListener("click", () => {
  navbar.classList.toggle("active");
});



// scrollbehovior
ScrollReveal({ 
    reset: true,
    distance: '60px',
    duration: 2500,
    delay: 400
});
ScrollReveal().reveal('.home_desc_1, .mission h1, .review h1, .about h1, .finacial h1,.application h1', { delay: 500,  origin: 'left' });
ScrollReveal().reveal('.mission_desc, .review_row, .finacial_row_1', { delay: 500,  origin: 'top' });
ScrollReveal().reveal('.about_row, .application_row', { delay: 600,  origin: 'bottom' });
ScrollReveal().reveal('.finacial_desc, .clients_desc_row, .contact_desc', { delay: 600,  origin: 'right' });