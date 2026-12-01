// Arreglo donde guardamos los servicios elegidos
let carrito = [];

// Seleccionamos los elementos del DOM por su ID
const listaCarrito = document.getElementById("lista-carrito");
const totalCarrito = document.getElementById("total-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const btnVaciar = document.getElementById("btn-vaciar");

// 1. Función para agregar un servicio al carrito
function agregarAlCarrito(nombre, precio) {
    // Buscamos si el servicio ya existe en el arreglo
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

// 2. Función para eliminar un ítem específico
function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}

// 3. Función principal que dibuja el carrito en el HTML
function actualizarCarrito() {
    // Limpiamos la lista actual en el DOM
    listaCarrito.innerHTML = "";

    let total = 0;
    let cantidadTotal = 0;

    // Recorremos el arreglo y creamos cada elemento <li>
    carrito.forEach((item, index) => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        cantidadTotal += item.cantidad;

        // Creamos el nodo <li> con createElement
        const li = document.createElement("li");
        li.className = "item-carrito";
        li.innerHTML = `
            <span>${item.nombre} (x${item.cantidad}) - $${subtotal}</span>
            <button onclick="eliminarDelCarrito(${index})">Eliminar</button>
        `;

        // Lo agregamos dentro del <ul id="lista-carrito">
        listaCarrito.appendChild(li);
    });

    // Actualizamos los textos del total y el contador usando getElementById
    totalCarrito.textContent = total;
    contadorCarrito.textContent = cantidadTotal;
}


btnVaciar.addEventListener("click", () => {
    carrito = [];
    actualizarCarrito();
});