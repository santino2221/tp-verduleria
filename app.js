let urlBaseDatos = "https://verduleria-353a1-default-rtdb.firebaseio.com/.json";

let btnMostrarProductos = document.getElementById("btnMostrarProductos");
let contenedorProductos = document.getElementById("contenedor-productos");
let mensajeEstado = document.getElementById("mensaje-estado");

btnMostrarProductos.onclick = function () {
  mensajeEstado.textContent = "Cargando productos...";

  fetch(urlBaseDatos)
    .then(function (respuesta) {
      return respuesta.json();
    })
    .then(function (productos) {
      let tarjetasHTML = "";

      for (let i = 0; i < productos.length; i++) {
        let producto = productos[i];

        if (producto) {
          tarjetasHTML += `
            <article class="tarjeta-producto">
              <div class="tarjeta-emoji">${producto.emoji}</div>
              <h2 class="tarjeta-titulo">${producto.nombre}</h2>
              <p class="tarjeta-cientifico">${producto.nombre_cientifico}</p>
              <p class="tarjeta-dato"><strong>Origen:</strong> ${producto.origen}</p>
              <p class="tarjeta-dato"><strong>Temporada:</strong> ${producto.temporada}</p>
              <p class="tarjeta-descripcion">${producto.descripcion}</p>
            </article>
          `;
        }
      }

      contenedorProductos.innerHTML = tarjetasHTML;
      mensajeEstado.textContent = "";
    })
    .catch(function () {
      contenedorProductos.innerHTML = "";
      mensajeEstado.textContent = "No se pudieron cargar los productos desde la base de datos.";
    });
};