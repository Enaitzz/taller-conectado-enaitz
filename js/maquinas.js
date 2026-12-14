// Carga los datos del CSV y crea una tarjeta por cada máquina.
const contenedorMaquinas = document.getElementById("lista-maquinas");

// Muestra el problema en la página, en vez de dejarla vacía si falla la carga.
function mostrarErrorMaquinas(mensaje) {
  contenedorMaquinas.textContent = mensaje;
  contenedorMaquinas.className = "mt-5 text-red-700";
}

if (!contenedorMaquinas) {
  throw new Error("No se encontró el espacio para mostrar las máquinas.");
}

if (!window.Papa) {
  mostrarErrorMaquinas("No se pudo cargar la herramienta para leer el archivo de máquinas.");
} else {
  Papa.parse("datos/maquinas.csv", {
    download: true,
    header: true,
    skipEmptyLines: true,
    complete: function (resultado) {
      if (resultado.errors.length > 0) {
        mostrarErrorMaquinas("No se han podido leer los datos de las máquinas.");
        return;
      }

      if (resultado.data.length === 0) {
        mostrarErrorMaquinas("El archivo de máquinas no contiene registros.");
        return;
      }

      const formatoEuros = new Intl.NumberFormat("es-ES", {
        maximumFractionDigits: 0
      });
      const tarjetas = document.createDocumentFragment();

      resultado.data.forEach(function (maquina) {
        const tarjeta = document.createElement("article");
        tarjeta.className = "rounded-lg border border-slate-200 bg-white p-5 shadow-sm";

        const codigo = document.createElement("p");
        codigo.className = "text-sm font-bold tracking-widest text-amber-700";
        codigo.textContent = maquina.codigo;

        const nombre = document.createElement("h3");
        nombre.className = "mt-2 text-xl font-bold text-slate-900";
        nombre.textContent = maquina.nombre;

        const detalles = document.createElement("dl");
        detalles.className = "mt-4 space-y-2 text-slate-600";

        const datos = [
          ["Proceso", maquina.tipo],
          ["Sección", maquina.seccion],
          ["Año de adquisición", maquina.anio_adquisicion],
          ["Coste por hora", formatoEuros.format(Number(maquina.coste_hora_eur)) + " €/hora"],
          ["Turnos", maquina.turnos]
        ];

        datos.forEach(function (dato) {
          const fila = document.createElement("div");
          fila.className = "flex justify-between gap-3";

          const etiqueta = document.createElement("dt");
          etiqueta.className = "font-medium";
          etiqueta.textContent = dato[0];

          const valor = document.createElement("dd");
          valor.className = "text-right";
          valor.textContent = dato[1];

          fila.append(etiqueta, valor);
          detalles.appendChild(fila);
        });

        tarjeta.append(codigo, nombre, detalles);
        tarjetas.appendChild(tarjeta);
      });

      contenedorMaquinas.replaceChildren(tarjetas);
    },
    error: function () {
      mostrarErrorMaquinas("No se pudo cargar datos/maquinas.csv. Comprueba que la web puede acceder al archivo.");
    }
  });
}
