/* ==========================================================
   SANITEX SARL — CONFIGURATION CENTRALE
   Modifiez ici : coordonnées, réseaux, actualités, produits,
   points de vente. Aucun autre fichier n'est à toucher.
   ========================================================== */
window.SANITEX = {
  name: "Sanitex",
  legalName: "Sanitex SARL",
  slogan: "La confiance au quotidien",
  phone: "+243 891 445 104",
  phoneTel: "+243891445104",
  email: "contact@sanitex.cd",
  location: "Kinshasa, République démocratique du Congo",
  copyright: "© 2026 Sanitex SARL. Tous droits réservés : Ir Exaucé Pelenda 2026",

  social: {
    instagram: "https://www.instagram.com/sanitex_rdc/",
    // TODO : remplacer par l'URL exacte de la page Facebook « Sanitex Rdc » quand elle sera confirmée
    facebook: "https://www.facebook.com/search/pages?q=Sanitex%20Rdc",
    whatsapp: "https://wa.me/243891445104"
  },

  /* Messages défilants de la barre « Actualités ».
     Ne mettre ici que des messages réels et validés. */
  news: [
    "SANITEX, la confiance au quotidien",
    "Des produits d'hygiène conçus pour votre bien-être",
    "Retrouvez nos produits près de chez vous",
    "Couches pour bébés et serviettes hygiéniques, fabriquées à Kinshasa"
  ],

  /* Photos optionnelles. Déposez vos fichiers dans assets/images/
     avec ces noms : si le fichier existe il est utilisé, sinon un visuel de marque s'affiche. */
  images: {
    logo: "assets/images/logo.png",
    hero: [
      "assets/images/hero-1.jpg",
      "assets/images/hero-2.jpg",
      "assets/images/hero-3.jpg",
      "assets/images/hero-4.jpg"
    ]
  },

  /* Google Maps.
     - embedKey vide  : carte intégrée sans clé (une adresse à la fois).
     - embedKey rempli: utilise l'API Maps Embed. Une clé Embed est publique par nature :
       restreignez-la OBLIGATOIREMENT par « référent HTTP » (votre domaine) dans Google Cloud.
       N'utilisez JAMAIS ici une clé privée de serveur. */
  maps: { embedKey: "", city: "Kinshasa, République démocratique du Congo" },

  /* Produits (visuels illustratifs, à remplacer par de vraies photos produit).
     kind : "diaper" | "pad" */
  products: [
    { id: "couches-small", cat: "couches", name: "Couches Sanitex Small", size: "3 – 6 kg", count: "52 couches",
      kind: "diaper", tag: "Nouveau-né", label: "SMALL 3-6 KGS", n: 52,
      desc: "Pour les premiers mois de bébé." },
    { id: "couches-medium", cat: "couches", name: "Couches Sanitex Medium", size: "5 – 11 kg", count: "48 couches",
      kind: "diaper", tag: "Best-seller", label: "MEDIUM 5-11 KGS", n: 48,
      desc: "Le format pour accompagner bébé qui grandit." },
    { id: "serviettes-240", cat: "serviettes", name: "Serviettes hygiéniques 240 mm", size: "240 mm", count: "10 bandes",
      kind: "pad", tag: "Quotidien", label: "240 mm", n: 10, accent: "#1d5fb4",
      desc: "Bandes hygiéniques pour le quotidien." },
    { id: "serviettes-280", cat: "serviettes", name: "Serviettes hygiéniques 280 mm", size: "280 mm", count: "10 bandes",
      kind: "pad", tag: "Protection +", label: "280 mm", n: 10, accent: "#c8102e",
      desc: "Bandes plus longues pour une protection prolongée." }
  ],

  /* Points de vente — ADRESSES FICTIVES ET TEMPORAIRES.
     Remplacez-les par les vraies adresses. Quand vous aurez les coordonnées réelles,
     renseignez lat et lng : elles seront utilisées automatiquement. */
  storesAreTemporary: true,
  communes: ["Gombe", "Limete", "Ngaliema", "Maluku"],
  stores: [
    { id: 1, name: "Kin Marché", address: "Avenue de la Libération", commune: "Gombe", lat: null, lng: null },
    { id: 2, name: "GG Mart", address: "Boulevard du 30 Juin", commune: "Gombe", lat: null, lng: null },
    { id: 3, name: "Pharmacie Bon Samaritain", address: "Avenue Kasa-Vubu", commune: "Limete", lat: null, lng: null },
    { id: 4, name: "Supermarché Le Bon Choix", address: "Avenue Kimbuta", commune: "Ngaliema", lat: null, lng: null },
    { id: 5, name: "Boutique Mama Nzambe", address: "Marché de Maluku", commune: "Maluku", lat: null, lng: null },
    { id: 6, name: "Pharmacie Espoir", address: "Route de Kinkole", commune: "Maluku", lat: null, lng: null }
  ],

  nav: [
    { label: "Accueil", href: "index.html" },
    { label: "Nos produits", href: "produits.html" },
    { label: "À propos", href: "a-propos.html" },
    { label: "Notre qualité", href: "qualite.html" },
    { label: "Conseils parents", href: "conseils.html" },
    { label: "Où acheter", href: "ou-acheter.html" },
    { label: "Contact", href: "contact.html" }
  ],
  footerDiscover: [
    { label: "Nos produits", href: "produits.html" },
    { label: "À propos", href: "a-propos.html" },
    { label: "Notre qualité", href: "qualite.html" },
    { label: "Conseils parents", href: "conseils.html" }
  ],
  footerHelp: [
    { label: "Où acheter", href: "ou-acheter.html" },
    { label: "Nous contacter", href: "contact.html" },
    { label: "Devenir distributeur", href: "distributeur.html" },
    { label: "FAQ", href: "faq.html" }
  ]
};
