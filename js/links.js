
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
// CARGAR LINKS AL ABRIR LA PÁGINA
// ========================================


function cargarLinks() {

    const linksGuardadosLocal = localStorage.getItem("misLinks");

    if (linksGuardadosLocal !== null) {
        misLinks = JSON.parse(linksGuardadosLocal);
    }

    linksGuardados.innerHTML = "";

    misLinks.forEach(function(link, indice) {

        const nuevoLink = document.createElement("a");
        nuevoLink.textContent = link.titulo;
        nuevoLink.href = link.url;
        nuevoLink.target = "_blank";
        nuevoLink.rel = "noopener noreferrer";

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "X";

        botonEliminar.addEventListener("click", function() {
            eliminarLink(indice);
        });

        const contenedor = document.createElement("div");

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
        alert("Por favor, introduce una URL válida que comience con https:// o http://");
        return;
    }

    misLinks.push({
        titulo: titulo,
        url: url
    });

    guardarLinks();

    const nuevoLink = document.createElement("a");
    nuevoLink.textContent = titulo;
    nuevoLink.href = url;
    nuevoLink.target = "_blank";
    nuevoLink.rel = "noopener noreferrer";

    linksGuardados.appendChild(nuevoLink);

    contadorLinks.textContent = misLinks.length;

    linkNombre.value = "";
    linkURL.value = "";
}

function eliminarLink(indice) {

    misLinks.splice(indice, 1);

    guardarLinks();

    cargarLinks();
}

cargarLinks();
