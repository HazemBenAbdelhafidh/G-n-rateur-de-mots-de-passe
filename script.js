// ---------- 1. Les éléments de la page ----------
const passwordInput = document.getElementById("password");
const btnAfficher = document.getElementById("btn-afficher");
const btnGenerer = document.getElementById("btn-generer");
const btnCopier = document.getElementById("btn-copier");
const message = document.getElementById("message");
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("length-value");

// ---------- 2. Les caractères possibles ----------
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const DIGITS = "0123456789";
const SYMBOLS = "!@#$%^&*";

// ---------- 3. Générer le mot de passe ----------
function generer() {
  let allowed = "";
  if (document.getElementById("upper").checked) allowed += UPPER;
  if (document.getElementById("lower").checked) allowed += LOWER;
  if (document.getElementById("digits").checked) allowed += DIGITS;
  if (document.getElementById("symbols").checked) allowed += SYMBOLS;

  // Erreur : rien n'est coché → message qui tremble
  if (allowed === "") {
    message.style.color = "#ff4c43";
    message.textContent = "Choisissez au moins une option.";
    animer(message, "shake");
    return;
  }

  const length = Number(lengthSlider.value);
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allowed.length);
    password += allowed[randomIndex];
  }

  passwordInput.value = password;
  message.textContent = "";

  // Succès : le champ du mot de passe apparaît en s'agrandissant
  animer(passwordInput, "pop");
}

function copier() {
  // Erreur : aucun mot de passe → message qui tremble
  if (passwordInput.value === "") {
    message.style.color = "#ff4c43";
    message.textContent = "Générez d'abord un mot de passe.";
    animer(message, "shake");
    return;
  }

  navigator.clipboard.writeText(passwordInput.value);
  message.style.color = "";
  message.textContent = "Mot de passe copié !";

  // Succès : le bouton Copier pulse
  animer(btnCopier, "pulse");
}

navigator.clipboard.writeText(passwordInput.value);
message.textContent = "Mot de passe copié !";

// ---------- 5. Afficher ou masquer ----------
function afficherOuMasquer() {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    btnAfficher.textContent = "Masquer";
  } else {
    passwordInput.type = "password";
    btnAfficher.textContent = "Afficher";
  }
}

// ---------- 6. Brancher les boutons ----------
btnGenerer.addEventListener("click", generer);
btnCopier.addEventListener("click", copier);
btnAfficher.addEventListener("click", afficherOuMasquer);

// Quand on bouge le curseur, on affiche la nouvelle longueur
lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});
// Joue une animation CSS sur un élément
// Le trick "offsetWidth" redémarre l'animation si elle a déjà été jouée
function animer(element, classe) {
  element.classList.remove(classe);
  void element.offsetWidth;
  element.classList.add(classe);
}

// Un premier mot de passe dès l'ouverture
