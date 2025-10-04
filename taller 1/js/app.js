// Cargar usuarios
async function getUsuarios() {
  let res = await fetch("json/usuarios.json");
  return await res.json();
}

// Cargar pacientes
async function getPacientes() {
  let res = await fetch("json/pacientes.json");
  return await res.json();
}

// Login
async function login() {
  let usuario = document.getElementById("usuario").value;
  let password = document.getElementById("password").value;
  let mensaje = document.getElementById("mensaje");

  let usuarios = await getUsuarios();
  let user = usuarios.find(u => u.usuario === usuario && u.password === password);

  if (user) {
    if (user.rol === "usuario") {
      document.getElementById("login-container").classList.add("oculto");
      document.getElementById("panel-usuario").classList.remove("oculto");
      document.getElementById("bienvenida").innerText = "Hola " + user.nombre + ", ¿cómo te sientes hoy?";
    } else {
      document.getElementById("login-container").classList.add("oculto");
      document.getElementById("panel-admin").classList.remove("oculto");
      document.getElementById("bienvenida-admin").innerText = "Bienvenido " + user.nombre;
      cargarPacientes();
    }
  } else {
    mensaje.innerText = "Usuario o contraseña incorrectos";
  }
}

// Chat simple
function enviarMensaje() {
  let entrada = document.getElementById("entrada").value;
  let chatbox = document.getElementById("chatbox");

  if (entrada.includes("triste")) {
    chatbox.innerHTML += "<p><b>Tú:</b> " + entrada + "</p><p><b>IA:</b> Entiendo tu tristeza. Respira profundo y recuerda que no estás solo.</p>";
  } else if (entrada.includes("ansioso") || entrada.includes("ansiedad")) {
    chatbox.innerHTML += "<p><b>Tú:</b> " + entrada + "</p><p><b>IA:</b> Para la ansiedad, prueba inhalar 4 seg, mantener 4, exhalar 6.</p>";
  } else {
    chatbox.innerHTML += "<p><b>Tú:</b> " + entrada + "</p><p><b>IA:</b> Gracias por compartir, estoy aquí para escucharte.</p>";
  }

  document.getElementById("entrada").value = "";
  chatbox.scrollTop = chatbox.scrollHeight;
}

// Pacientes
async function cargarPacientes() {
  let pacientes = await getPacientes();
  let tbody = document.querySelector("#tabla-pacientes tbody");
  tbody.innerHTML = "";
  pacientes.forEach(p => {
    tbody.innerHTML += `<tr>
      <td>${p.id}</td>
      <td>${p.nombre}</td>
      <td>${p.tipo_id}</td>
      <td>${p.numero_id}</td>
      <td>${p.problema}</td>
    </tr>`;
  });
}

// Mostrar módulos
function mostrarModulo(id) {
  document.querySelectorAll(".modulo").forEach(m => m.classList.add("oculto"));
  document.getElementById("modulo-" + id).classList.remove("oculto");
}

// Logout
function logout() {
  location.reload();
}
