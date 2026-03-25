// DATOS DE PRODUCTOS
const productos = [

    {
        id: 1,
        nombre: 'Laptop Gaming',
        categoria: 'electronica',
        precio: 1299.99,
        original: 1599.99,
        descripcion: 'Laptop de alto rendimiento para gaming'
    },

    {
        id: 2,
        nombre: 'Smartphone Pro X',
        categoria: 'electronica',
        precio: 899.99,
        original: 1099.99,
        descripcion: 'Smartphone con cámara profesional y pantalla AMOLED'
    },

    {
        id: 3,
        nombre: 'Auriculares Inalambricos',
        categoria: 'electronica',
        precio: 149.99,
        original: 199.99,
        descripcion: 'Auriculares con cancelacion activa de ruido'
    },

    {
        id: 4,
        nombre: 'Smartwatch Series 7',
        categoria: 'electronica',
        precio: 299.99,
        original: 349.99,
        descripcion: 'Reloj inteligente con monitoreo de salud avanzado'
    },

    {
        id: 5,
        nombre: 'Zapatillas Urbanas',
        categoria: 'moda',
        precio: 59.99,
        original: 89.99,
        descripcion: 'Zapatillas cómodas y modernas para uso diario'
    },

    {
        id: 6,
        nombre: 'Casaca de Cuero',
        categoria: 'moda',
        precio: 129.99,
        original: 179.99,
        descripcion: 'Casaca de cuero genuino estilo motociclista'
    },

    {
        id: 7,
        nombre: 'Reloj de Moda',
        categoria: 'moda',
        precio: 39.99,
        original: 59.99,
        descripcion: 'Reloj elegante con correa ajustable'
    },

    {
        id: 8,
        nombre: 'Bolso Casual',
        categoria: 'moda',
        precio: 24.99,
        original: 39.99,
        descripcion: 'Bolso ligero y espacioso para uso diario'
    },

    {
        id: 9,
        nombre: 'Aspiradora Robot',
        categoria: 'hogar',
        precio: 199.99,
        original: 249.99,
        descripcion: 'Aspiradora inteligente con sensores de navegación'
    },

    {
        id: 10,
        nombre: 'Lampara LED Decorativa',
        categoria: 'hogar',
        precio: 29.99,
        original: 49.99,
        descripcion: 'Lampara LED con multiples colores y modos'
    },

    {
        id: 11,
        nombre: 'Set de Ollas Antiadherentes',
        categoria: 'hogar',
        precio: 89.99,
        original: 119.99,
        descripcion: 'Juego completo de ollas de alta calidad'
    },

    {
        id: 12,
        nombre: 'Sillon Reclinable',
        categoria: 'hogar',
        precio: 249.99,
        original: 329.99,
        descripcion: 'Sillon comodo con funcion reclinable'
    },

    // DIVERSION
    {
        id: 13,
        nombre: 'Consola de Videojuegos',
        categoria: 'diversion',
        precio: 399.99,
        original: 499.99,
        descripcion: 'Consola de ultima generacion para juegos'
    },

    {
        id: 14,
        nombre: 'Patineta Electrica',
        categoria: 'diversion',
        precio: 299.99,
        original: 349.99,
        descripcion: 'Patineta electrica con larga duracion de bateria'
    },

    {
        id: 15,
        nombre: 'Juego de Mesa Familiar',
        categoria: 'diversion',
        precio: 19.99,
        original: 29.99,
        descripcion: 'Juego divertido para toda la familia'
    },

    {
        id: 16,
        nombre: 'Drone con Camara HD',
        categoria: 'diversion',
        precio: 149.99,
        original: 199.99,
        descripcion: 'Drone compacto con camara de alta definicion'
    }

];

// ===============================
// ESTADO DEL CARRITO
// ===============================
let carrito = [];
let filtroActivo = 'todos';

// ===============================
// ELEMENTOS DEL DOM
// ===============================
const productosContainer = document.getElementById('productosContainer');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartBadge = document.getElementById('cartBadge');
const carritoItems = document.getElementById('carritoItems');
const carritoResumen = document.getElementById('carritoResumen');

// ===============================
// INICIO
// ===============================
document.addEventListener('DOMContentLoaded', () => {
    renderizarProductos(productos);
    cargarCarritoDelLocal();
    inicializarAnimaciones?.();
    configurarScroll?.();
});

// ===============================
// FILTRAR PRODUCTOS
// ===============================
filterBtns.forEach(btn => {

    btn.addEventListener('click', (e) => {

        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');

        filtroActivo = e.target.dataset.filter;

        const productosFiltrados =
            filtroActivo === 'todos'
                ? productos
                : productos.filter(p => p.categoria === filtroActivo);

        renderizarProductos(productosFiltrados);
    });

});

// ===============================
// FILTRAR DESDE TARJETAS
// ===============================
function filtrarPor(categoria) {

    filterBtns.forEach(btn => {

        btn.classList.remove('active');

        if (btn.dataset.filter === categoria) {
            btn.classList.add('active');
        }

    });

    document
        .getElementById('productos')
        .scrollIntoView({ behavior: 'smooth' });

    filtroActivo = categoria;

    const productosFiltrados =
        productos.filter(p => p.categoria === categoria);

    renderizarProductos(productosFiltrados);
}

// ===============================
// RENDERIZAR PRODUCTOS
// ===============================
function renderizarProductos(productosAMostrar) {

    productosContainer.innerHTML = '';

    productosAMostrar.forEach(producto => {

        const card = document.createElement('div');
        card.classList.add('col-md-3', 'mb-4');

        card.innerHTML = `
        <div class="product-card">

            <div class="product-image">
                ${getEmojiPorCategoria(producto.categoria)}
            </div>

            <div class="product-body">

                <span class="product-category">
                    ${producto.categoria}
                </span>

                <h6>${producto.nombre}</h6>

                <p class="product-description">
                    ${producto.descripcion}
                </p>

                <div class="product-footer">

                    <div class="product-price">

                        <span class="original">
                            $${producto.original.toFixed(2)}
                        </span>

                        $${producto.precio.toFixed(2)}

                    </div>

                    <button
                        class="btn btn-primary btn-sm btn-add-cart"
                        onclick="agregarAlCarrito(${producto.id})">

                        <i class="bi bi-cart-plus"></i>

                    </button>

                </div>

            </div>

        </div>
        `;

        productosContainer.appendChild(card);

    });
}

// ===============================
// EMOJI POR CATEGORIA
// ===============================
function getEmojiPorCategoria(categoria) {

    const emojis = {
        electronica: '💻',
        moda: '👗',
        hogar: '🏠',
        diversion: '🎮'
    };

    return emojis[categoria] || '📦';
}

// ===============================
// AGREGAR AL CARRITO
// ===============================
function agregarAlCarrito(idProducto) {

    const producto = productos.find(p => p.id === idProducto);
    if (!producto) return;

    const itemEnCarrito =
        carrito.find(item => item.id === idProducto);

    if (itemEnCarrito) {

        itemEnCarrito.cantidad++;

    } else {

        carrito.push({
            ...producto,
            cantidad: 1
        });

    }

    actualizarCarrito();

    mostrarNotificacion(`${producto.nombre} agregado al carrito`);

    guardarCarritoEnLocal();
}

// ===============================
// ELIMINAR DEL CARRITO
// ===============================
function eliminarDelCarrito(idProducto) {

    carrito = carrito.filter(item => item.id !== idProducto);

    actualizarCarrito();

    guardarCarritoEnLocal();
}

// ===============================
// ACTUALIZAR CANTIDAD
// ===============================
function actualizarCantidad(idProducto, nuevaCantidad) {

    if (nuevaCantidad <= 0) {

        eliminarDelCarrito(idProducto);
        return;

    }

    const itemEnCarrito =
        carrito.find(item => item.id === idProducto);

    if (itemEnCarrito) {

        itemEnCarrito.cantidad = nuevaCantidad;

        actualizarCarrito();

        guardarCarritoEnLocal();
    }
}

// ===============================
// ACTUALIZAR CARRITO
// ===============================
function actualizarCarrito() {

    const totalItems =
        carrito.reduce((sum, item) =>
            sum + item.cantidad, 0);

    cartBadge.textContent = totalItems;

    if (carrito.length === 0) {

        carritoItems.innerHTML =
            '<p class="text-muted text-center">El carrito está vacío</p>';

        carritoResumen.style.display = 'none';

        return;
    }

    carritoItems.innerHTML = carrito.map(item => `

        <div class="cart-item">

            <div class="cart-item-info">
                <div class="cart-item-name">${item.nombre}</div>
                <div class="cart-item-price">$${item.precio.toFixed(2)}</div>
            </div>

            <div class="cart-item-quantity">

                <button
                class="btn btn-sm btn-outline-secondary"
                onclick="actualizarCantidad(${item.id}, ${item.cantidad - 1})">

                <i class="bi bi-dash"></i>

                </button>

                <input
                type="number"
                value="${item.cantidad}"
                min="1"
                onchange="actualizarCantidad(${item.id}, parseInt(this.value))">

                <button
                class="btn btn-sm btn-outline-secondary"
                onclick="actualizarCantidad(${item.id}, ${item.cantidad + 1})">

                <i class="bi bi-plus"></i>

                </button>

            </div>

            <button
            class="btn remove"
            onclick="eliminarDelCarrito(${item.id})">

            <i class="bi bi-trash"></i>

            </button>

        </div>

    `).join('');

    const subtotal =
        carrito.reduce((sum, item) =>
            sum + (item.precio * item.cantidad), 0);

    document.getElementById('subtotal').textContent =
        `${subtotal.toFixed(2)}`;

    document.getElementById('total').textContent =
        `${subtotal.toFixed(2)}`;

    carritoResumen.style.display = 'block';
}

// ===============================
// LOCAL STORAGE
// ===============================
function guardarCarritoEnLocal() {

    localStorage.setItem(
        'carrito',
        JSON.stringify(carrito)
    );

}

function cargarCarritoDelLocal() {

    const carritoGuardado =
        localStorage.getItem('carrito');

    if (!carritoGuardado) return;

    try {

        carrito = JSON.parse(carritoGuardado);

        actualizarCarrito();

    } catch (error) {

        console.error(
            'Error cargando carrito',
            error
        );

        carrito = [];
    }
}

// ===============================
// NOTIFICACIONES
// ===============================
function mostrarNotificacion(mensaje, tipo = 'success') {

    const toast = document.createElement('div');

    toast.className =
        `toast-notification ${tipo === 'error' ? 'error' : ''}`;

    const icono =
        tipo === 'error'
            ? 'exclamation-circle-fill'
            : 'check-circle-fill';

    toast.innerHTML = `
        <i class="bi ${icono}"></i>
        ${mensaje}
    `;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.style.animation =
            'slideInUp 0.3s ease reverse';

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, 3000);
}

//scroll suave para enlaces anclados
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
        }
    });
});

//ANIMACIONES

//ANIMACIONES
function inicializarAnimaciones() {
    //animacion del navbar al hacer scroll
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        if (scrollTop > lastScrollTop) {
            //scroll hacia abajo
            navbar.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
        } else {
            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        }
    });

    //efecto de ripple en botones
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            ripple.classList.add('ripple'); // Nota: En la imagen dice ripley, probablemente deba ser ripple
            this.appendChild(ripple);

            setTimeout(() => { ripple.remove(); }, 600);
        });
    });

    //animacion del contador del carrito
    const cartBadge = document.getElementById('cartBadge');
    const observerOptions = {
        threshold: 0.1
    };

    //animamos el badge cuando cambia su valor
    cartBadge.addEventListener('animationend', () => {
        cartBadge.style.animation = 'none';
        setTimeout(() => {
            cartBadge.style.animation = '';
        }, 10);
    });

    //animacion de los iconos del footer con hover
    document.querySelectorAll('.social-icon').forEach((icon, index) => {
        icon.style.animation = `slideInUp 0.8s ease ${0.2 + index * 0.1}s forwards`;
        icon.addEventListener('mouseenter', () => {
            icon.style.animation = 'rotateSpin 0.6s ease';
        });
    });

    //scroll Reveal
    function configurarScroll() {
        const elementos = document.querySelectorAll('section, .category-card, .product-card');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    if (entry.target.classList.contains('reveal')) {
                        entry.target.style.animation = 'slideInUp 0.7s ease forwards';
                    }
                }
            });

        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        });

        elementos.forEach(el => {
            observer.observe(el);
        });
    }

    //estilos de ripple
    const style = document.createElement('style');
    style.textContent = `
.btn {
    position: relative;
    overflow: hidden;
}

.ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    transform: scale(0);
    animation: rippleAnimation 0.6s ease-out;
    pointer-events: none;
}

@keyframes rippleAnimation {
    to {
        transform: scale(4);
        opacity: 0;
    }
}

.product-image::after {
    animation: none;
}
`;
    document.head.appendChild(style);
}

