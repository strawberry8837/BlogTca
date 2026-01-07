// Efecto de suavizado para los enlaces de navegación
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const section = document.querySelector(this.getAttribute('href'));
        section.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Mensaje de bienvenida en consola
console.log("Blog sobre TCA cargado correctamente. El conocimiento es el primer paso para la sanación.");

// Función opcional para resaltar secciones al pasar el mouse
const sections = document.querySelectorAll('.section-card');
sections.forEach(sec => {
    sec.addEventListener('mouseenter', () => {
        sec.style.borderColor = "#1a5276";
    });
    sec.addEventListener('mouseleave', () => {
        sec.style.borderColor = "#3498db";
    });
});