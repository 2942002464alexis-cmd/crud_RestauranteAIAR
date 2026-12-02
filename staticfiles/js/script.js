const header = document.querySelector('header');

window.addEventListener('scroll', function(){
    header.classList.toggle('sticky', window.scrollY > 60);
});

// Rutas exactas basadas en las etiquetas de tu HTML
const imagenes = [
    'img/Nuestros tacos más buscados.jpg',
    'img/tacos.jpg',
    'img/Promociones.jpg',
    'img/tacos.png.jpg'
];

const heroSection = document.querySelector('.hero');
const intervalo = 5000;
let indiceImagen = 0;

function cambiarImagen() {
    if (!heroSection) return;

    heroSection.style.backgroundImage = `linear-gradient(to left,
        rgba(137,41,73,0.6),
        rgba(67,106,172,0.6),
        rgba(67,183,184,0.6)), url('${imagenes[indiceImagen]}')`;

    indiceImagen = (indiceImagen + 1) % imagenes.length;
}

// Ejecuta una vez al inicio y luego cada 5 segundos
cambiarImagen();
setInterval(cambiarImagen, intervalo);

// Muestra el menu en pantallas pequeñas
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.menu');
let enlace = document.querySelectorAll('.menu a');

menu.onclick = () => {
    navbar.classList.toggle('open');
    menu.classList.toggle('bx-x');
};

enlace.forEach(link => {
    link.onclick = () => {
        navbar.classList.remove('open');
        menu.classList.remove('bx-x');
    };
});

// VALIDACIÓN DEL FORMULARIO DE CONTACTO
const formulario = document.querySelector('#form-contacto');

if (formulario) {
    formulario.addEventListener('submit', function(e) {
        e.preventDefault(); // Evita que la página se recargue sola

        const nombre = document.querySelector('#nombre').value.trim();
        const email = document.querySelector('#email').value.trim();
        const mensaje = document.querySelector('#mensaje').value.trim();

        // 1. Validar que el nombre y el mensaje tengan datos[cite: 1]
        if (nombre === '' || mensaje === '') {
            alert('Por favor, completa los campos de Nombre y Mensaje.');
            return;
        }

        // 2. Validar que el correo sea válido[cite: 1]
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email)) {
            alert('Por favor, ingresa un correo electrónico válido.');
            return;
        }

        // Si todo está correcto:
        alert('¡Mensaje enviado con éxito! Gracias por contactar a Taco \'Madre\'.');
        formulario.reset(); // Limpia el formulario
    });
}