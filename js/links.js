
const linkNombre = document.getElementById("link-nombre");
const linkURL = document.getElementById("link-space");
const botonAgregar = document.getElementById("agregar-link");
const linksGuardados = document.getElementById("links-guardados");
const contadorLinks = document.getElementById("contador-links");

let misLinks = [];

// ========================================
// GUARDAR LINKS
// ========================================

function guardarLinks() {
    localStorage.setItem("misLinks", JSON.stringify(misLinks));
}

// ========================================
// CARGAR Y MOSTRAR LINKS
// ========================================

function cargarLinks() {

    const linksGuardadosLocal = localStorage.getItem("misLinks");

    if (linksGuardadosLocal !== null) {
        misLinks = JSON.parse(linksGuardadosLocal);
    }

    linksGuardados.innerHTML = "";

    misLinks.forEach(function(link, indice) {

        // CONTENEDOR DEL LINK

        const contenedor = document.createElement("div");
        contenedor.classList.add("link-item");

        // ENLACE

        const nuevoLink = document.createElement("a");
        nuevoLink.textContent = link.titulo;
        nuevoLink.href = link.url;
        nuevoLink.target = "_blank";
        nuevoLink.rel = "noopener noreferrer";

        // BOTÓN ELIMINAR

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "×";
        botonEliminar.type = "button";
        botonEliminar.classList.add("eliminar-link");
        botonEliminar.setAttribute("aria-label", "Eliminar " + link.titulo);

        botonEliminar.addEventListener("click", function() {
            eliminarLink(indice);
        });

        // AGREGAR ELEMENTOS AL CONTENEDOR

        contenedor.appendChild(nuevoLink);
        contenedor.appendChild(botonEliminar);

        linksGuardados.appendChild(contenedor);

    });

    contadorLinks.textContent = misLinks.length;
}

// ========================================
// AGREGAR NUEVOS LINKS
// ========================================

botonAgregar.addEventListener("click", agregarLink);

function agregarLink() {

    const titulo = linkNombre.value.trim();
    const url = linkURL.value.trim();

    if (titulo === "" || url === "") {
        alert("Por favor, completa ambos campos.");
        return;
    }

    if (!url.startsWith("https://") && !url.startsWith("http://")) {
        alert("Por favor, introduce una URL válida.");
        return;
    }

    misLinks.push({
        titulo: titulo,
        url: url
    });

    guardarLinks();
    cargarLinks();

    linkNombre.value = "";
    linkURL.value = "";
}

// ========================================
// ELIMINAR LINKS
// ========================================

function eliminarLink(indice) {

    misLinks.splice(indice, 1);

    guardarLinks();
    cargarLinks();
}

// ========================================
// INICIAR
// ========================================

cargarLinks();
