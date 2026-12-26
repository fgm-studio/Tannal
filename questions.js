// Les noms des thèmes, affichés en haut du jeu
const themes = {
  tout: "Tout",
  manger: "Manger",
  amis: "Amour et amis",
  vie: "Vie quotidienne"
};

// Pour ajouter une question : copie une ligne, change les textes
// et donne un numéro (id) jamais utilisé. Ne change pas les anciens
// numéros : les liens déjà envoyés à des amis s'en servent.
const questions = [
  { id: 1,  theme: "manger", a: "Du thiéboudienne tous les jours, à vie", b: "Ne plus jamais en manger" },
  { id: 2,  theme: "manger", a: "Le yassa de ta mère", b: "N'importe quel restaurant, gratuit" },
  { id: 3,  theme: "manger", a: "Un mois sans attaya", b: "Un mois sans WhatsApp" },
  { id: 4,  theme: "manger", a: "Manger le xooñ tout seul", b: "Partager, mais choisir ton morceau de viande en premier" },
  { id: 5,  theme: "manger", a: "Un bissap sans sucre", b: "Un café Touba froid" },
  { id: 6,  theme: "manger", a: "Trop de piment", b: "Pas de sel du tout" },
  { id: 7,  theme: "manger", a: "Un dibi à 2 h du matin", b: "Un ndambé bien chaud à 8 h" },
  { id: 8,  theme: "manger", a: "Faire la vaisselle après la Tabaski", b: "Éplucher tous les oignons avant" },
  { id: 9,  theme: "manger", a: "Dire à ta tante que son plat est raté", b: "En reprendre deux fois avec le sourire" },
  { id: 10, theme: "manger", a: "Du mafé froid", b: "Du thiakry chaud" },

  { id: 11, theme: "amis", a: "Ta mère lit tous tes messages", b: "Ton crush lit tous tes messages" },
  { id: 12, theme: "amis", a: "Un « vu » sans réponse", b: "Une réponse trois jours après : « ok »" },
  { id: 13, theme: "amis", a: "Un ami toujours en retard", b: "Un ami qui n'a jamais de monnaie" },
  { id: 14, theme: "amis", a: "Présenter ton crush à toute la famille demain", b: "Attendre cinq ans" },
  { id: 15, theme: "amis", a: "Un vocal de 8 minutes", b: "40 messages d'un seul mot" },
  { id: 16, theme: "amis", a: "Danser seul devant tout le monde à un mariage", b: "Faire un discours sans préparation" },
  { id: 17, theme: "amis", a: "Liker par erreur une photo de 2019", b: "Envoyer la capture d'écran à la personne concernée" },
  { id: 18, theme: "amis", a: "Un ami qui dit toujours la vérité", b: "Un ami qui te défend toujours, même quand tu as tort" },
  { id: 19, theme: "amis", a: "Oublier l'anniversaire de ton meilleur ami", b: "Qu'il oublie le tien" },
  { id: 20, theme: "amis", a: "Trouver l'amour demain", b: "Trouver un million de FCFA demain" },

  { id: 21, theme: "vie", a: "Deux heures d'embouteillage avec de la bonne musique", b: "Une heure à pied sous le soleil" },
  { id: 22, theme: "vie", a: "Une coupure de courant pendant le match", b: "Plus de connexion pendant une semaine" },
  { id: 23, theme: "vie", a: "Arriver à l'heure au mariage et attendre 4 heures", b: "Arriver à la fin et rater le repas" },
  { id: 24, theme: "vie", a: "1 % de batterie toute la journée", b: "Un téléphone chargé, mais sans crédit" },
  { id: 25, theme: "vie", a: "Ta tenue de fête prête un mois avant, mais ratée", b: "Parfaite, mais livrée une heure après la fête" },
  { id: 26, theme: "vie", a: "Voir le Sénégal gagner la Coupe du monde", b: "Gagner toi-même 50 millions de FCFA" },
  { id: 27, theme: "vie", a: "Vivre à Dakar sans voir la mer", b: "Vivre au bord de la mer, loin de tes amis" },
  { id: 28, theme: "vie", a: "Négocier tous les prix, même au supermarché", b: "Ne plus jamais pouvoir négocier" },
  { id: 29, theme: "vie", a: "Te lever à 5 h tous les jours", b: "Ne jamais dormir avant 3 h" },
  { id: 30, theme: "vie", a: "Tes parents commentent toutes tes photos", b: "Ton ancien prof commente toutes tes photos" }
];
