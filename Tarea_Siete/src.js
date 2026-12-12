
import './src.css';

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
