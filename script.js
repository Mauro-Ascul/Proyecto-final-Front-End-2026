
let carrito = [];


const listaCarrito = document.getElementById("lista-carrito");
const totalCarrito = document.getElementById("total-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const btnVaciar = document.getElementById("btn-vaciar");


function agregarAlCarrito(nombre, precio) {

    const itemExistente = carrito.find(producto => producto.nombre === nombre);

    if (itemExistente) {
        itemExistente.cantidad += 1;
    } else {
        carrito.push({
            nombre: nombre,
            precio: precio,
            cantidad: 1
        });
    }

    actualizarCarrito();
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}

function actualizarCarrito() {

    listaCarrito.innerHTML = "";

    let total = 0;
    let cantidadTotal = 0;

    carrito.forEach((item, index) => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        cantidadTotal += item.cantidad;

        const li = document.createElement("li");
        li.className = "item-carrito";
        li.innerHTML = `
            <span>${item.nombre} (x${item.cantidad}) - $${subtotal}</span>
            <button onclick="eliminarDelCarrito(${index})">Eliminar</button>
        `;

        listaCarrito.appendChild(li);
    });

    totalCarrito.textContent = total;
    contadorCarrito.textContent = cantidadTotal;
}

btnVaciar.addEventListener("click", () => {
    carrito = [];
    actualizarCarrito();
});