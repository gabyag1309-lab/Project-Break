const longitud = document.getElementById("longitud");
const longitudValor = document.getElementById("longitud-valor");
const passwordInput = document.getElementById("password");
const botonCopiar = document.getElementById("copy");
const seguridadPassword = document.getElementById("secured-password");
const botonMostrar = document.getElementById("toggle-password");

botonMostrar.addEventListener("click", mostrarContraseña);

longitud.addEventListener("input", function() {
    longitudValor.textContent = longitud.value;
});

longitudValor.textContent = longitud.value;

const mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const minusculas = "abcdefghijklmnopqrstuvwxyz";
const numeros = "0123456789";
const simbolos = "!@#$%^&*()-+";
const todosLosCaracteres= mayusculas + minusculas + numeros + simbolos;


const botonGenerar = document.getElementById("generar");
botonGenerar.addEventListener("click", generarContraseña);


function generarContraseña() {
   let contraseña = "";

    const longitudContraseña = Number(longitud.value);

    const mayusculaAleatoria = mayusculas[
    Math.floor(Math.random() * mayusculas.length)
    ];

    const minusculaAleatoria = minusculas[
    Math.floor(Math.random() * minusculas.length)
    ];

    const numeroAleatorio = numeros[
    Math.floor(Math.random() * numeros.length)
    ];

    const simboloAleatorio = simbolos[
    Math.floor(Math.random() * simbolos.length)
    ];

    contraseña += mayusculaAleatoria;
    contraseña += minusculaAleatoria;
    contraseña += numeroAleatorio;
    contraseña += simboloAleatorio;


    for (let i = 0; i < longitudContraseña - 4; i++) {

        const indiceAleatorio = Math.floor(
            Math.random() * todosLosCaracteres.length
        );

        const caracterAleatorio = todosLosCaracteres[indiceAleatorio];

        contraseña += caracterAleatorio;

    }
    const separacion = contraseña.split("");
    separacion.sort(() => Math.random() - 0.5);
    contraseña = separacion.join("");

    passwordInput.value = contraseña;
    if (passwordInput.value !== "") {
    seguridadPassword.hidden = false;
}
}

botonCopiar.addEventListener("click", copiarContraseña);

function copiarContraseña() {
    navigator.clipboard.writeText(passwordInput.value);
}

function mostrarContraseña() {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        botonMostrar.textContent = "Ocultar";
    } else {
        passwordInput.type = "password";
        botonMostrar.textContent = "Mostrar";
    }
}