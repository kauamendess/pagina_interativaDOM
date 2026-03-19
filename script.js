const inputNome = document.getElementById("nome");
const btnEnviar = document.getElementById("btnEnviar");
const mensagem = document.getElementById("mensagem");
const btnTema = document.getElementById("btnTema");
const body = document.body;

// Evento para exibir mensagem
btnEnviar.addEventListener("click", function() {
  const nome = inputNome.value;

  if (nome.trim() === "") {
    mensagem.textContent = "Por favor, digite seu nome.";
  } else {
    mensagem.textContent = "Olá, " + nome + "! Seja bem-vindo!";
  }
});

// Evento para alternar tema
btnTema.addEventListener("click", function() {
  if (body.classList.contains("light")) {
    body.classList.remove("light");
    body.classList.add("dark");
  } else {
    body.classList.remove("dark");
    body.classList.add("light");
  }
});