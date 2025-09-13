let euro = document.getElementById("euro");
let dinar = document.getElementById("dinar");

// Taux correct  en 2025
let taux = 150.96;

// Quand on tape dans Euro → convertir en DA
euro.onkeyup = function() {
    dinar.value = (euro.value * taux).toFixed(2);
}

// Quand on tape dans DA → convertir en Euro
dinar.onkeyup = function() {
    euro.value = (dinar.value / taux).toFixed(2);
}

// Réinitialiser les champs
resetBtn.onclick = function() {
  euro.value = "";
  dinar.value = "";
}
