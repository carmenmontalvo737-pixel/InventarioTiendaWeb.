// Lista de usuarios registrados
let usuarios = [];

// Inventario inicial
let productos = [
    {id: 1, nombre: "Arroz", cantidad: 50, precio: 3000},
    {id: 2, nombre: "Azúcar", cantidad: 30, precio: 4000}
];

// Registro de usuarios
function registrar(){

    usuarios.push({
        usuario: document.getElementById("regUser").value,
        password: document.getElementById("regPass").value
    });

    alert("Usuario registrado correctamente");
}

// Inicio de sesión
function login(){

    const usuario = document.getElementById("loginUser").value;
    const password = document.getElementById("loginPass").value;

    const existe = usuarios.find(
        u => u.usuario === usuario && u.password === password
    );

    if(existe){
        document.getElementById("mensaje").innerText =
        "Autenticación satisfactoria";
    }else{
        document.getElementById("mensaje").innerText =
        "Error en la autenticación";
    }
}

// Agregar producto
function agregarProducto(){

    const nuevoProducto = {
        id: Date.now(),
        nombre: document.getElementById("nombre").value,
        cantidad: document.getElementById("cantidad").value,
        precio: document.getElementById("precio").value
    };

    productos.push(nuevoProducto);

    mostrarInventario();
}

// Editar producto
function editarProducto(id){

    const producto = productos.find(p => p.id === id);

    const nuevoNombre =
    prompt("Nuevo nombre:", producto.nombre);

    const nuevaCantidad =
    prompt("Nueva cantidad:", producto.cantidad);

    const nuevoPrecio =
    prompt("Nuevo precio:", producto.precio);

    producto.nombre = nuevoNombre;
    producto.cantidad = nuevaCantidad;
    producto.precio = nuevoPrecio;

    mostrarInventario();
}

// Eliminar producto
function eliminarProducto(id){

    productos =
    productos.filter(p => p.id !== id);

    mostrarInventario();
}

// Mostrar inventario
function mostrarInventario(){

    const tabla =
    document.getElementById("tabla");

    tabla.innerHTML = "";

    productos.forEach(producto => {

        tabla.innerHTML += `
        <tr>
            <td>${producto.id}</td>
            <td>${producto.nombre}</td>
            <td>${producto.cantidad}</td>
            <td>${producto.precio}</td>
            <td>
                <button onclick="editarProducto(${producto.id})">
                Editar
                </button>

                <button onclick="eliminarProducto(${producto.id})">
                Eliminar
                </button>
            </td>
        </tr>
        `;
    });
}

// Mostrar inventario al iniciar
mostrarInventario();