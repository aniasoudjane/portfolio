// Récupération des éléments
let loginForm = document.getElementById("loginForm");
let registerForm = document.getElementById("registerForm");
let showRegister = document.getElementById("showRegister");
let showLogin = document.getElementById("showLogin");

// Quand on clique sur "Créer un compte"
showRegister.onclick = function() {
  loginForm.classList.remove("active");
  registerForm.classList.add("active");
};

// Quand on clique sur "Se connecter"
showLogin.onclick = function() {
  registerForm.classList.remove("active");
  loginForm.classList.add("active");
};

// Validation simple quand on clique sur un bouton "submit"
let forms = document.querySelectorAll("form");
for (let i = 0; i < forms.length; i++) {
  forms[i].onsubmit = function(event) {
    event.preventDefault();
    alert("Formulaire soumis (maquette visuelle) !");
  };
}
