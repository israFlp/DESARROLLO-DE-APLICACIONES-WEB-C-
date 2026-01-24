const productos = [
    { nombre: "Laptop", precio: 850, descripcion: "Equipo portátil para trabajo" },
    { nombre: "Mouse", precio: 15, descripcion: "Mouse inalámbrico" },
    { nombre: "Teclado", precio: 30, descripcion: "Teclado mecánico básico" }
];

const lista = document.getElementById("listaProductos");
const template = document.getElementById("templateProducto");
const form = document.getElementById("formProducto");

// Renderizar productos
function renderizarProductos() {
    lista.innerHTML = "";

    productos.forEach((producto, index) => {
        const clon = template.content.cloneNode(true);

        clon.querySelector(".nombre").textContent = producto.nombre;
        clon.querySelector(".precio").textContent = `Precio: $${producto.precio}`;
        clon.querySelector(".descripcion").textContent = producto.descripcion;

        clon.querySelector(".eliminar").addEventListener("click", () => {
            eliminarProducto(index);
        });

        lista.appendChild(clon);
    });
}

// Agregar producto
form.addEventListener("submit", e => {
    e.preventDefault();

    const nuevoProducto = {
        nombre: form.nombre.value,
        precio: form.precio.value,
        descripcion: form.descripcion.value
    };

    productos.push(nuevoProducto);
    form.reset();
    renderizarProductos();
});

// Eliminar producto
function eliminarProducto(index) {
    productos.splice(index, 1);
    renderizarProductos();
}

// Cargar lista al iniciar
renderizarProductos();
