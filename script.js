// ===== Bouton retour en haut =====
const btnHaut = document.getElementById("haut");

window.onscroll = function () {
  if (window.scrollY > 400) {
    btnHaut.style.display = "block";
  } else {
    btnHaut.style.display = "none";
  }
};

btnHaut.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};

// ===== Défilement fluide sur le menu =====
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const cible = document.querySelector(this.getAttribute("href"));
    cible.scrollIntoView({
      behavior: "smooth"
    });
  });
});


