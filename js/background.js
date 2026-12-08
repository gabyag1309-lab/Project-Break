const rutaImagenes = window.location.pathname.includes("/html/")
    ? "../imagenes/"
    : "./imagenes/";

const imagenes = [
    `${rutaImagenes}imagen1.JPEG`,
    `${rutaImagenes}imagen2.JPEG`,
    `${rutaImagenes}imagen3.PNG`,
    `${rutaImagenes}imagen4.PNG`,
    `${rutaImagenes}imagen5.JPEG`,
    `${rutaImagenes}imagen6.JPEG`,
    `${rutaImagenes}imagen7.JPEG`,
    `${rutaImagenes}imagen8.JPEG`,
    `${rutaImagenes}imagen9.JPEG`,
    `${rutaImagenes}imagen10.JPEG`,
    `${rutaImagenes}imagen11.JPEG`,
    `${rutaImagenes}imagen12.PNG`,
    `${rutaImagenes}imagen13.JPEG`,
    `${rutaImagenes}imagen14.JPEG`,
    `${rutaImagenes}imagen15.JPEG`,
    `${rutaImagenes}imagen16.JPEG`,
    `${rutaImagenes}imagen17.JPEG`,
    `${rutaImagenes}imagen18.PNG`
];

function cambiarFondo() {

    const indiceAleatorio = Math.floor(Math.random() * imagenes.length);

    const imagenSeleccionada = imagenes[indiceAleatorio];

    document.body.style.backgroundImage = `
        linear-gradient(
            rgba(23, 44, 72, 0.12),
            rgba(23, 44, 72, 0.12)
        ),
        url("${imagenSeleccionada}")
    `;
}
cambiarFondo();
setInterval(cambiarFondo, 15000);