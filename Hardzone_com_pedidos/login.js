
const password = document.getElementById("password");
const toggle = document.getElementById("togglePassword");
toggle.addEventListener("click", () => {
  const showing = password.type === "text";
  password.type = showing ? "password" : "text";
  toggle.textContent = showing ? "Mostrar" : "Ocultar";
  toggle.setAttribute("aria-label", showing ? "Mostrar senha" : "Ocultar senha");
});
const message = document.getElementById("loginMessage");
document.getElementById("loginForm").addEventListener("submit", event => {
  event.preventDefault();
  message.textContent = "A tela de login está pronta visualmente, mas ainda não está conectada a um sistema de autenticação. Para validar usuários e senhas, é necessário integrar um backend.";
  message.classList.add("show");
});
document.getElementById("forgotPassword").addEventListener("click", event => {
  event.preventDefault();
  message.textContent = "A recuperação de senha ainda precisa ser conectada ao sistema de contas.";
  message.classList.add("show");
});
document.getElementById("createAccount").addEventListener("click", event => {
  event.preventDefault();
  message.textContent = "A página de cadastro ainda não foi implementada. Esta versão inclui a área de entrada.";
  message.classList.add("show");
});
