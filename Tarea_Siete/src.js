import './src.css';

// Seleccionar el documento
const html = document.documentElement;

// Seleccionar el botón de cambio de tema
const btnTema = document.querySelector('#btn-tema');

// Recuperar el tema guardado
const temaGuardado = localStorage.getItem('tema');

// Aplicar el tema inicial
if (temaGuardado === 'dark') {
    html.classList.add('dark');
}

// Cambiar el tema al presionar el botón
if (btnTema) {
    btnTema.addEventListener('click', () => {

        html.classList.toggle('dark');

        const temaActual = html.classList.contains('dark')
            ? 'dark'
            : 'light';

        localStorage.setItem('tema', temaActual);

    });
}

// Seleccionar todos los productos
const productos = document.querySelectorAll('article');

// Configurar el contador de cada producto
productos.forEach(producto => {

    const btnAumentar = producto.querySelector('[data-increase]');
    const btnDisminuir = producto.querySelector('[data-decrease]');
    const cantidad = producto.querySelector('[data-quantity]');

    // Aumentar cantidad
    btnAumentar.addEventListener('click', () => {
        cantidad.textContent = Number(cantidad.textContent) + 1;
    });

    // Disminuir cantidad
    btnDisminuir.addEventListener('click', () => {

        const valorActual = Number(cantidad.textContent);

        if (valorActual > 1) {
            cantidad.textContent = valorActual - 1;
        }

    });

});