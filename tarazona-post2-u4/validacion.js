"use strict";

// MOSTRAR ERROR
function mostrarError(id, mensaje) {
  const campo = document.querySelector(`#${id}`);
  const span = document.querySelector(`#error-${id}`);

  campo.classList.add("invalido");
  campo.classList.remove("valido");

  span.textContent = mensaje;
  span.classList.add("visible");
}

// LIMPIAR ERROR
function limpiarError(id) {
  const campo = document.querySelector(`#${id}`);
  const span = document.querySelector(`#error-${id}`);

  campo.classList.remove("invalido");
  campo.classList.add("valido");

  span.textContent = "";
  span.classList.remove("visible");
}

// VALIDACIONES
function validarNombre() {
  const campo = document.querySelector("#nombre");

  if (!campo.value) {
    mostrarError("nombre", "Nombre obligatorio");
    return false;
  }

  if (campo.value.length < 3) {
    mostrarError("nombre", "Mínimo 3 caracteres");
    return false;
  }

  limpiarError("nombre");
  return true;
}

function validarEmail() {
  const campo = document.querySelector("#email");

  if (!campo.value) {
    mostrarError("email", "Email obligatorio");
    return false;
  }

  if (!campo.validity.valid) {
    mostrarError("email", "Email inválido");
    return false;
  }

  limpiarError("email");
  return true;
}

function validarPassword() {
  const campo = document.querySelector("#password");

  if (!campo.value) {
    mostrarError("password", "Contraseña obligatoria");
    return false;
  }

  if (campo.value.length < 8) {
    mostrarError("password", "Mínimo 8 caracteres");
    return false;
  }

  if (!/[A-Z]/.test(campo.value) || !/[0-9]/.test(campo.value)) {
    mostrarError("password", "Debe tener mayúscula y número");
    return false;
  }

  limpiarError("password");
  return true;
}

function validarConfirmar() {
  const p = document.querySelector("#password").value;
  const c = document.querySelector("#confirmar").value;

  if (!c) {
    mostrarError("confirmar", "Confirma contraseña");
    return false;
  }

  if (p !== c) {
    mostrarError("confirmar", "No coinciden");
    return false;
  }

  limpiarError("confirmar");
  return true;
}

function validarTelefono() {
  const campo = document.querySelector("#telefono");

  if (!campo.value) return true;

  if (!campo.validity.valid) {
    mostrarError("telefono", "Teléfono inválido");
    return false;
  }

  limpiarError("telefono");
  return true;
}

// EVENTOS BLUR
document.querySelector("#nombre").addEventListener("blur", validarNombre);
document.querySelector("#email").addEventListener("blur", validarEmail);
document.querySelector("#password").addEventListener("blur", validarPassword);
document.querySelector("#confirmar").addEventListener("blur", validarConfirmar);
document.querySelector("#telefono").addEventListener("blur", validarTelefono);

// SUBMIT
document.querySelector("#form-registro").addEventListener("submit", (e) => {

  e.preventDefault();

  const ok = [
    validarNombre(),
    validarEmail(),
    validarPassword(),
    validarConfirmar(),
    validarTelefono()
  ].every(v => v);

  if (ok) {
    const msg = document.querySelector("#mensaje-exito");
    msg.classList.remove("oculto");
    msg.classList.add("visible");

    setTimeout(() => {
      e.target.reset();
      msg.classList.remove("visible");
      msg.classList.add("oculto");
    }, 2000);
  }
});
