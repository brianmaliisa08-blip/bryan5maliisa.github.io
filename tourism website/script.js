let slideIndex = 0;
const slides = document.querySelectorAll('.slides');

function showSlides() {
    slides.forEach(slide => slide.style.opacity = 0);
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].style.opacity = 1;
}

setInterval(showSlides, 5000); 
slides[0].style.opacity = 1;