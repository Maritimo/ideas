async function cargarTarjetas() {
  const contenedor = document.getElementById("cards");
  const contador = document.getElementById("item-count");
  const error = document.getElementById("error-message");

  try {
    const respuesta = await fetch("data/cards.json", { cache: "no-store" });
    if (!respuesta.ok) throw new Error(`No se pudo leer data/cards.json (HTTP ${respuesta.status}).`);

    const tarjetas = await respuesta.json();
    if (!Array.isArray(tarjetas)) throw new Error("El archivo JSON debe contener una lista de tarjetas.");

    contenedor.replaceChildren();
    contador.textContent = `${tarjetas.length} ${tarjetas.length === 1 ? "recurso" : "recursos"}`;

    if (tarjetas.length === 0) {
      contenedor.innerHTML = '<div class="loading-card">Todavía no hay contenidos. Añade tarjetas en data/cards.json.</div>';
      return;
    }

    tarjetas.forEach((tarjeta, indice) => {
      const enlace = document.createElement("a");
      enlace.className = "card";
      enlace.href = tarjeta.url || "#";
      enlace.setAttribute("aria-label", `Abrir ${tarjeta.titulo || "recurso"}`);

      const top = document.createElement("div");
      top.className = "card-top";
      const numero = document.createElement("span");
      numero.className = "card-number";
      numero.textContent = `IDEA / ${String(indice + 1).padStart(2, "0")}`;
      const flecha = document.createElement("span");
      flecha.className = "card-arrow";
      flecha.setAttribute("aria-hidden", "true");
      flecha.textContent = "↗";
      top.append(numero, flecha);

      const categoria = document.createElement("span");
      categoria.className = "card-category";
      categoria.textContent = tarjeta.categoria || "Recurso";

      const titulo = document.createElement("h3");
      titulo.textContent = tarjeta.titulo || "Sin título";
      const descripcion = document.createElement("p");
      descripcion.textContent = tarjeta.descripcion || "";

      enlace.append(top, categoria, titulo, descripcion);
      contenedor.appendChild(enlace);
    });
  } catch (e) {
    contenedor.innerHTML = '<div class="loading-card">No se pudieron cargar los recursos.</div>';
    contador.textContent = "Sin datos";
    error.hidden = false;
    error.textContent = `${e.message} Comprueba que data/cards.json existe y que estás abriendo la web mediante un servidor web (por ejemplo, GitHub Pages).`;
  }
}

document.addEventListener("DOMContentLoaded", cargarTarjetas);
