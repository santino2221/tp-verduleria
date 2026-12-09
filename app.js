import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import {
  getDatabase,
  ref,
  get
} from "https://www.gstatic.com/firebasejs/11.1.0/firebase-database.js";

let firebaseConfig = {
  apiKey: "AIzaSyARlGmUBE9--_qKDEm_tSGpgVi9vkL_YSA",
  authDomain: "verduleria-353a1.firebaseapp.com",
  databaseURL: "https://verduleria-353a1-default-rtdb.firebaseio.com",
  projectId: "verduleria-353a1",
  storageBucket: "verduleria-353a1.firebasestorage.app",
  messagingSenderId: "788701459785",
  appId: "1:788701459785:web:5b5dcd33267c0244ee9698",
  measurementId: "G-YY11GFMRPB"
};

let app = initializeApp(firebaseConfig);
let database = getDatabase(app);

let btnMostrarProductos = document.getElementById("btnMostrarProductos");
let contenedorProductos = document.getElementById("contenedor-productos");
let mensajeEstado = document.getElementById("mensaje-estado");

btnMostrarProductos.addEventListener("click", function () {
  mensajeEstado.textContent = "";

  let productosRef = ref(database, "productos");

  get(productosRef)
    .then(function (snapshot) {
      if (!snapshot.exists()) {
        throw new Error("No se encontraron datos en 'productos'");
      }

      let datos = snapshot.val();
      let productos = [];

      if (Array.isArray(datos)) {
        productos = datos;
      } else {
        let claves = Object.keys(datos);
        for (let i = 0; i < claves.length; i++) {
          productos.push(datos[claves[i]]);
        }
      }

      let tarjetasHTML = "";

      for (let i = 0; i < productos.length; i++) {
        let producto = productos[i];
        if (!producto) {
          continue;
        }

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

      contenedorProductos.innerHTML = tarjetasHTML;
    })
    .catch(function (error) {
      console.error(error);
      contenedorProductos.innerHTML = "";
      mensajeEstado.textContent =
        "No se pudieron cargar los productos. Revisá la consola o la base de datos.";
    });
});