// Elementos del DOM
const botonDetalle = document.getElementById('botonDetalle');
const mensajeInicial = document.getElementById('mensajeInicial');
const fotosContainer = document.getElementById('fotosContainer');
const mensajeFinal = document.getElementById('mensajeFinal');
const musica = document.getElementById('musica');

// Texto del mensaje inicial
const mensajeTexto = "Eres lo mejor que me ha pasado y sé que no soy de pronto lo mejor para ti, pero estoy haciendo el intento para mejorar y ser lo que realmente te mereces. No soy detallista pero lo intento y esto lo hice con mucho amor para ti 🥹.";

// Crear corazones cayendo
for(let i=0;i<50;i++){
    const corazon = document.createElement('div');
    corazon.classList.add('corazon');
    corazon.style.left = Math.random()*100 + 'vw';
    corazon.style.animationDuration = (3 + Math.random()*5) + 's';
    corazon.style.width = (10 + Math.random()*10) + 'px';
    corazon.style.height = corazon.style.width;
    fotosContainer.appendChild(corazon);
}

// Función de escritura mecánica
function escribirTexto(element, texto, velocidad = 50, callback) {
    element.innerHTML = '';
    let i = 0;
    const interval = setInterval(() => {
        element.innerHTML += texto.charAt(i);
        i++;
        if(i >= texto.length) {
            clearInterval(interval);
            if(callback) callback();
        }
    }, velocidad);
}

// Orden específico de las fotos
const fotosOrdenadas = [
    'img/foto2.jpeg',
    'img/foto6.jpeg',
    'img/foto5.jpeg',
    'img/foto10.jpeg',
    'img/foto4.jpeg',
    'img/foto6.jpeg'
    
    
];

// Función mostrar fotos con transición desde lejos más lenta
function mostrarFotos() {
    const duracionFoto = 7000; // cada foto 4 segundos

    fotosOrdenadas.forEach((src, index) => {
        setTimeout(() => {
            const img = document.createElement('img');
            img.src = src;
            img.classList.add('foto');
            img.style.transform = 'translate(-50%, -50%) scale(0.2)'; // empieza pequeña
            img.style.opacity = 0;
            img.style.transition = 'transform 2s ease, opacity 2s ease'; // transición lenta
            fotosContainer.appendChild(img);

            // animar aparición
            setTimeout(() => {
                img.style.transform = 'translate(-50%, -50%) scale(1)';
                img.style.opacity = 1;
            }, 50);

            // desaparecer suavemente después de 4s
            setTimeout(() => {
                img.style.opacity = 0;
                img.style.transform = 'translate(-50%, -50%) scale(1.2)';
            }, duracionFoto - 500); 
        }, duracionFoto * index);
    });

    // Mostrar mensaje final al terminar la última foto
    setTimeout(() => {
        mensajeFinal.style.opacity = 1;
    }, duracionFoto * fotosOrdenadas.length);
}

// Evento del botón
botonDetalle.addEventListener('click', () => {
    // Reproducir música
    musica.play();

    // Escribir el mensaje inicial
    escribirTexto(mensajeInicial, mensajeTexto, 40, () => {
        // Mantener visible un poco después de terminar
        setTimeout(() => {
            mensajeInicial.style.opacity = 0;
            setTimeout(() => {
                mensajeInicial.style.display = 'none';
                mostrarFotos();
            }, 1000);
        }, 2000);
    });
});

