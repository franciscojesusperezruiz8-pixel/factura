let total = 0;
let productos = [];

function agregarProducto() {
  const producto = document.getElementById("producto").value;
  const cantidad = parseFloat(document.getElementById("cantidad").value);
  const precio = parseFloat(document.getElementById("precio").value);

  if (!producto || !cantidad || !precio) return alert("Completa todo");

  const subtotal = cantidad * precio;
  total += subtotal;

  productos.push({ producto, cantidad, precio, subtotal });

  document.getElementById("tabla").innerHTML += `
    <tr>
      <td>${producto}</td>
      <td>${cantidad}</td>
      <td>${precio}</td>
      <td>${subtotal}</td>
    </tr>
  `;

  document.getElementById("total").innerText = total;

  limpiarCampos();
}

function limpiarCampos() {
  document.getElementById("producto").value = "";
  document.getElementById("cantidad").value = "";
  document.getElementById("precio").value = "";
}

function guardarFactura() {
  const cliente = document.getElementById("cliente").value;

  if (!cliente || productos.length === 0) {
    return alert("Faltan datos");
  }

  const factura = {
    cliente,
    productos,
    total,
    fecha: new Date().toLocaleString()
  };

  let facturas = JSON.parse(localStorage.getItem("facturas")) || [];
  facturas.push(factura);

  localStorage.setItem("facturas", JSON.stringify(facturas));

  alert("Guardado 🔥");

  location.reload();
}

// MOSTRAR HISTORIAL
function mostrarHistorial() {
  const contenedor = document.getElementById("historial");
  const facturas = JSON.parse(localStorage.getItem("facturas")) || [];

  contenedor.innerHTML = "";

  facturas.forEach((f, index) => {
    contenedor.innerHTML += `
      <div class="factura">
        <strong>${f.cliente}</strong><br>
        ${f.fecha}<br>
        Total: $${f.total}
        <button onclick="eliminarFactura(${index})">Eliminar</button>
      </div>
    `;
  });
}

function eliminarFactura(index) {
  let facturas = JSON.parse(localStorage.getItem("facturas")) || [];
  facturas.splice(index, 1);

  localStorage.setItem("facturas", JSON.stringify(facturas));
  mostrarHistorial();
}

mostrarHistorial();
