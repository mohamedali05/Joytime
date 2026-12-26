// Packs anniversaire affichés sur la page /anniversaire (une colonne par pack).
// `nom` est aussi la valeur envoyée par le formulaire : il doit rester identique
// à la liste FORMULES de api/reservation.js.
// Les prix de départ (350 DT pour 10 personnes, 35 DT par personne) sont repris
// dans l'introduction de pages/Anniversaire.jsx, homeText.js et seoText.js : les
// mettre à jour ensemble. Les données structurées lues par Google (voir
// packsDonneesStructurees plus bas) suivent automatiquement.
import photoPlayground from "../assets/anniversaires/pack-playground.webp";
import photoPlaystation from "../assets/playstation_1.webp";
import photoTentation from "../assets/playground_1.webp";
import photoJoytime from "../assets/anniversaires/pack-joytime.webp";
import { SITE_URL } from "./seoText";

const CHAUSSETTES = { icone: "🧦", texte: "Chaussettes antidérapantes" };
const PIZZA = { icone: "🍕", texte: "Mini-pizza au choix (Margherita ou Neptune)" };
const BURGERS_OU_PIZZA = {
    icone: "🍔",
    texte: "Deux mini-burgers avec frites, ou une mini-pizza au choix (Margherita ou Neptune)",
};
const BOISSON = { icone: "🥤", texte: "Une boisson au choix (eau 0,5 L ou soda)" };
const CARTE_JEUX = { icone: "🎟️", texte: "Une carte de jeux de 100 DT pour le groupe" };
const DECORATION = { icone: "🎉", texte: "Décoration de fête" };
const GATEAU = { icone: "🎂", texte: "Gâteau d'anniversaire de 20 cm (chocolat ou noisettes)" };

export const packsAnniversaire = [
    {
        nom: "Pack Playground",
        accroche: "Idéal pour les amateurs de sauts et d'aventures !",
        photo: photoPlayground,
        photoAlt: "Enfant en plein saut sur les trampolines de JoyTime",
        photoCadrage: "top", // garde la tête visible quand la photo est recadrée
        couleur: "#5bb8ee",
        prix: 350,
        prixParPersonne: 35,
        inclus: [
            { icone: "🤸", texte: "1 heure au parc trampoline et labyrinthe" },
            CHAUSSETTES,
            PIZZA,
            { icone: "💧", texte: "Une bouteille d'eau minérale (0,5 L)" },
            CARTE_JEUX,
        ],
    },
    {
        nom: "Pack PlayStation",
        accroche: "La formule parfaite pour les gamers !",
        photo: photoPlaystation,
        photoAlt: "Espace PlayStation 5 de JoyTime : jeux et manette",
        photoCadrage: "bottom", // garde le titre de la photo au-dessus du bandeau
        couleur: "#ff8fc0",
        prix: 350,
        prixParPersonne: 35,
        inclus: [
            { icone: "🎮", texte: "2 heures à l'espace PlayStation 5" },
            BURGERS_OU_PIZZA,
            BOISSON,
            CARTE_JEUX,
        ],
    },
    {
        nom: "Pack Tentation",
        accroche: "L'offre complète pour fêter un anniversaire inoubliable !",
        photo: photoTentation,
        photoAlt: "Petite fille dans la piscine à balles de JoyTime",
        couleur: "#ff9f4a",
        prix: 500,
        prixParPersonne: 50,
        inclus: [
            { icone: "🤸", texte: "2 heures au parc trampoline et labyrinthe" },
            CHAUSSETTES,
            PIZZA,
            { icone: "🍟", texte: "Une portion de frites" },
            BOISSON,
            CARTE_JEUX,
            DECORATION,
            GATEAU,
        ],
    },
    {
        nom: "Pack JOYTIME",
        accroche: "L'expérience ultime combinant toutes nos activités !",
        photo: photoJoytime,
        photoAlt: "Trampolines, arcade, PlayStation 5 et aire de jeux réunis autour du logo JoyTime",
        couleur: "#fbcf60",
        misEnAvant: "Le plus complet",
        prix: 600,
        prixParPersonne: 60,
        inclus: [
            { icone: "🤸", texte: "1 heure au parc trampoline et labyrinthe" },
            { icone: "🎮", texte: "1 heure à l'espace PlayStation 5" },
            CHAUSSETTES,
            BURGERS_OU_PIZZA,
            BOISSON,
            CARTE_JEUX,
            DECORATION,
            GATEAU,
        ],
    },
];

// Référencement : les packs et leurs prix au format schema.org, reliés à la fiche
// d'établissement de index.html par son @id.
export const packsDonneesStructurees = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${SITE_URL}/anniversaire#packs`,
    name: "Packs anniversaire enfant JoyTime",
    url: `${SITE_URL}/anniversaire`,
    itemListElement: packsAnniversaire.map((pack) => ({
        "@type": "Offer",
        name: pack.nom,
        description: `${pack.accroche} Pour 10 personnes, soit ${pack.prixParPersonne} DT par personne.`,
        price: pack.prix,
        priceCurrency: "TND",
        url: `${SITE_URL}/anniversaire`,
        itemOffered: {
            "@type": "Service",
            name: `Anniversaire enfant – ${pack.nom}`,
            serviceType: "Anniversaire enfant",
            description: pack.inclus.map(({ texte }) => texte).join(" ; "),
            areaServed: "Tunis",
            provider: { "@id": `${SITE_URL}/#etablissement` },
        },
    })),
};
