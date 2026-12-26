// 1. Les éléments de la page
const zoneThemes = document.querySelector("#themes");
const jeu = document.querySelector("#jeu");
const fin = document.querySelector("#fin");
const zoneChoix = document.querySelector(".choix");
const boutonA = document.querySelector("#choix-a");
const boutonB = document.querySelector("#choix-b");
const compteur = document.querySelector("#compteur");
const partager = document.querySelector("#partager");

// 2. L'état du jeu : ce que le jeu doit retenir
let theme = "tout";
let paquet = [];   // les questions mélangées
let position = 0;  // où on en est dans le paquet
let reponse = "";  // "a", "b" ou vide

// 3. Mélange une liste, comme un jeu de cartes
function melanger(liste) {
  const copie = [...liste];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

// 4. Démarre une partie. "premiere" est la question d'un lien reçu, s'il y en a un
function demarrer(premiere) {
  paquet = melanger(questions.filter(q => theme === "tout" || q.theme === theme));
  if (premiere) {
    paquet = [premiere, ...paquet.filter(q => q !== premiere)];
  }
  position = 0;
  afficher();
}

// 5. Affiche la question en cours, ou l'écran de fin
function afficher() {
  const termine = position >= paquet.length;
  jeu.hidden = termine;
  fin.hidden = !termine;
  if (termine) return;

  const q = paquet[position];
  boutonA.textContent = q.a;
  boutonB.textContent = q.b;
  compteur.textContent = (position + 1) + " / " + paquet.length;
  choisir("");
}

// 6. Retient le choix et met la bonne carte en avant
function choisir(lettre) {
  reponse = lettre;
  boutonA.setAttribute("aria-pressed", lettre === "a");
  boutonB.setAttribute("aria-pressed", lettre === "b");
  zoneChoix.classList.toggle("repondu", lettre !== "");
  preparerPartage();
}

// 7. Prépare le message WhatsApp
function preparerPartage() {
  const q = paquet[position];
  let message = "Tu préfères…\n1) " + q.a + "\nou\n2) " + q.b + "\n";
  message += reponse ? "\nMoi, j'ai choisi le " + (reponse === "a" ? 1 : 2) + ". Et toi ?" : "\nTu choisis quoi ?";
  // L'adresse du jeu est ajoutée seulement quand il est en ligne
  if (location.protocol === "https:") {
    message += "\n" + location.href.split("#")[0] + "#" + q.id;
  }
  partager.href = "https://wa.me/?text=" + encodeURIComponent(message);
}

// 8. Crée un bouton par thème
for (const cle in themes) {
  const bouton = document.createElement("button");
  bouton.textContent = themes[cle];
  bouton.setAttribute("aria-pressed", cle === theme);
  bouton.addEventListener("click", () => {
    theme = cle;
    for (const b of zoneThemes.children) b.setAttribute("aria-pressed", b === bouton);
    demarrer();
  });
  zoneThemes.append(bouton);
}

// 9. Les clics
boutonA.addEventListener("click", () => choisir("a"));
boutonB.addEventListener("click", () => choisir("b"));
document.querySelector("#suivant").addEventListener("click", () => { position++; afficher(); });
document.querySelector("#rejouer").addEventListener("click", () => demarrer());

// 10. C'est parti ! Un lien reçu (…#12) commence par la question 12
demarrer(questions.find(q => q.id === Number(location.hash.slice(1))));
