// Référencement : titre (onglet + ligne bleue dans Google) et description
// (texte sous le titre dans Google) de chaque page, appliqués par
// components/Seo.jsx à chaque changement de page.
// Les valeurs de la page d'accueil sont aussi écrites en dur dans index.html
// (pour les aperçus WhatsApp / Facebook, qui n'exécutent pas le JavaScript) :
// garder les deux identiques.
// Repères : titre ≈ 60 caractères max, description ≈ 155 caractères max
// (au-delà, Google coupe avec « … »).

export const SITE_URL = "https://www.joytimetunisie.com";

export const seoText = {
    "/": {
        title: "JoyTime Aouina, Tunis – Café, aire de jeux, arcade & PS5",
        description:
            "Café-restaurant, aire de jeux pour enfants, salle d'arcade et consoles PS5 à Aouina, Tunis. Un lieu unique pour jouer, se détendre et partager.",
    },
    "/menu": {
        title: "Menu JoyTime – Café-restaurant à Aouina, Tunis",
        description:
            "Pizzas, burgers, tacos, crêpes, petits-déjeuners, milkshakes et cafés : découvrez la carte du café-restaurant JoyTime à Aouina, Tunis.",
    },
    "/anniversaire": {
        title: "Anniversaire enfant à Tunis (Aouina) – Packs JoyTime",
        description:
            "Anniversaire enfant à Aouina, Tunis : 4 packs dès 350 DT pour 10 personnes. Trampolines, PS5, arcade, repas et gâteau selon le pack. Réservez en ligne.",
    },
    "/nous-contacter": {
        title: "Contact & accès – JoyTime, Aouina, Tunis",
        description:
            "Contactez JoyTime sur WhatsApp au 98 785 305 ou sur nos réseaux. Retrouvez-nous au 59 Avenue Khaled Ibn El Walid, Aouina, Tunis 2045.",
    },
};
