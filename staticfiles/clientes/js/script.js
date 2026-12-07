const header = document.querySelector('header');

if (header) {
    window.addEventListener('scroll', function () {
        header.classList.toggle('sticky', window.scrollY > 60);
    });
}

// Rutas estáticas de Django para el carrusel
const imagenes = [
    '/static/clientes/img/Nuestros tacos más buscados.jpg',
    '/static/clientes/img/tacos.jpg',
    '/static/clientes/img/Promociones.jpg',
    '/static/clientes/img/tacos.png.jpg'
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

if (heroSection) {
    cambiarImagen();
    setInterval(cambiarImagen, intervalo);
}

// Menú responsivo en pantallas pequeñas
const menu = document.querySelector('#menu-icon');
const navbar = document.querySelector('.menu');
const enlaces = document.querySelectorAll('.menu a');

if (menu && navbar) {
    menu.onclick = () => {
        navbar.classList.toggle('open');
        menu.classList.toggle('bx-x');
    };

    enlaces.forEach(link => {
        link.onclick = () => {
            navbar.classList.remove('open');
            menu.classList.remove('bx-x');
        };
    });
}

// Validación del formulario de contacto
const formulario = document.querySelector('#form-contacto');

if (formulario) {
    formulario.addEventListener('submit', function (e) {
        e.preventDefault();

        const nombre = document.querySelector('#nombre').value.trim();
        const email = document.querySelector('#email').value.trim();
        const mensaje = document.querySelector('#mensaje').value.trim();

        if (nombre === '' || mensaje === '') {
            alert('Por favor, completa los campos de Nombre y Mensaje.');
            return;
        }

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email)) {
            alert('Por favor, ingresa un correo electrónico válido.');
            return;
        }

        alert("¡Mensaje enviado con éxito! Gracias por contactar a Taco 'Madre.");
        formulario.reset();
    });
}
