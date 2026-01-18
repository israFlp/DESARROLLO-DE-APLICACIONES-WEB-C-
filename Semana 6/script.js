const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const password = document.getElementById("password");
const confirmar = document.getElementById("confirmar");
const edad = document.getElementById("edad");
const enviar = document.getElementById("enviar");

function validarNombre() {
    if (nombre.value.length >= 3) {
        nombre.classList.add("valido");
        nombre.classList.remove("invalido");
        errorNombre.textContent = "";
        return true;
    } else {
        nombre.classList.add("invalido");
        errorNombre.textContent = "Mínimo 3 caracteres";
        return false;
    }
}

function validarCorreo() {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (regex.test(correo.value)) {
        correo.classList.add("valido");
        correo.classList.remove("invalido");
        errorCorreo.textContent = "";
        return true;
    } else {
        correo.classList.add("invalido");
        errorCorreo.textContent = "Correo no válido";
        return false;
    }
}

function validarPassword() {
    const regex = /^(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (regex.test(password.value)) {
        password.classList.add("valido");
        password.classList.remove("invalido");
        errorPassword.textContent = "";
        return true;
    } else {
        password.classList.add("invalido");
        errorPassword.textContent = "Mínimo 8 caracteres, un número y un carácter especial";
        return false;
    }
}

function validarConfirmacion() {
    if (password.value === confirmar.value && confirmar.value !== "") {
        confirmar.classList.add("valido");
        confirmar.classList.remove("invalido");
        errorConfirmar.textContent = "";
        return true;
    } else {
        confirmar.classList.add("invalido");
        errorConfirmar.textContent = "Las contraseñas no coinciden";
        return false;
    }
}

function validarEdad() {
    if (edad.value >= 18) {
        edad.classList.add("valido");
        edad.classList.remove("invalido");
        errorEdad.textContent = "";
        return true;
    } else {
        edad.classList.add("invalido");
        errorEdad.textContent = "Debe ser mayor o igual a 18";
        return false;
    }
}

function validarFormulario() {
    if (
        validarNombre() &&
        validarCorreo() &&
        validarPassword() &&
        validarConfirmacion() &&
        validarEdad()
    ) {
        enviar.disabled = false;
    } else {
        enviar.disabled = true;
    }
}

nombre.addEventListener("input", validarFormulario);
correo.addEventListener("input", validarFormulario);
password.addEventListener("input", validarFormulario);
confirmar.addEventListener("input", validarFormulario);
edad.addEventListener("input", validarFormulario);

document.getElementById("formulario").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Formulario enviado correctamente ✔️");
});
