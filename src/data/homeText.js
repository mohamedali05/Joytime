export const homeText = {
    heroTitle: [
        "Joytime,",
        "Jouez. Vibrez. Partagez."
    ],
    heroDescription: "Café, aire de jeux, arcade et consoles. Un lieu unique pour jouer, se détendre et partager.",
    // En-tête vidéo : montage d'extraits des reels Instagram (voir components/HeroMontage.jsx).
    montage: {
        label: "Vidéo d'ambiance : extraits du café, du parc de jeux, des arcades et de la zone PS5 JoyTime.",
        activerSon: "Activer la musique",
        couperSon: "Couper la musique",
    },
    // Ancien en-tête animé (JOYO à Tunis), conservé mais plus affiché.
    trailer: {
        label: "Vidéo d'accueil : JOYO, la mascotte de JoyTime, se promène dans une rue de Tunis au coucher du soleil et s'arrête devant la salle d'arcade JoyTime.",
        lieu: "Tunis · 19h47",
        // Bandeau écrit qui défile en bas de la vidéo pendant et après la voix off.
        bandeau: [
            { texte: "هيا تجي تتفرهد معنا في جوي تايم", lang: "ar" },
            { texte: "Venez vous éclater chez JoyTime", lang: "fr" },
            { texte: "مرحبا بكم", lang: "ar" },
            { texte: "Bienvenue !", lang: "fr" },
        ],
        activerSon: "Activer le son",
        couperSon: "Couper le son",
    },
    // Présentation affichée entre la vidéo et « Nos services » (Markdown).
    // Elle sert aussi au référencement : on y place les mots que les gens
    // tapent sur Google (café avec espace enfants, aire de jeux Aouina,
    // anniversaire enfant Tunis…). Les liens commençant par « / » restent
    // dans le site sans recharger la page.
    presentation: {
        title: "Café-restaurant et espace de jeux à Aouina, Tunis",
        text: `**JoyTime** est un **café-restaurant avec espace enfants** au cœur d'Aouina, à Tunis. Pendant que vous profitez d'un café, d'un petit-déjeuner ou d'une pizza, les enfants se défoulent en toute sécurité dans notre **aire de jeux** : trampolines, labyrinthe et piscine à balles.

Pour les grands comme pour les petits, notre **salle d'arcade** réunit des bornes rétro et modernes, et notre espace **PS5** accueille vos sessions de jeu entre amis.

Vous préparez un **anniversaire d'enfant à Tunis** ? Nos formules tout compris (jeux, repas, gâteau, décoration) commencent à 35 DT par personne : [découvrez nos packs anniversaire](/anniversaire).
`,
    },
    servicesTitle: "Nos services",
    cards: [
        {
            title: "PS5",
            desc: `Installez-vous confortablement chez Joytime et plongez dans l’univers du gaming nouvelle génération avec nos consoles **PlayStation 5**.

Affrontez vos amis sur vos jeux préférés et vivez des sessions intenses dans une ambiance fun et moderne, pensée pour le partage et le plaisir.

---

### 🎮 Tarifs

- **1 plat + 1 boisson** = 2 heures / manette
            `,
        },
        {
            title: "Arcade",
            desc: `Retrouvez toute la magie des salles de jeux chez **Joytime** avec notre sélection de bornes rétro et modernes. 🎮

### Carte Arcade

- Il vous suffit de la recharger pour profiter de tous nos jeux  
- Rechargez votre carte et plongez dans une expérience arcade authentique, fun et accessible à tous  

Chez **Joytime**, redécouvrez le plaisir du jeu en toute simplicité, entre nostalgie et modernité.
`,
        },
        {
            title: "Café",
            desc: `Prenez une pause chez **Joytime** et profitez d’un espace café moderne et convivial.

☕ Boissons chaudes, cocktails rafraîchissants et desserts gourmands vous accompagnent entre deux sessions de jeu.

🍕 Que ce soit pour un snack rapide ou un moment détente entre amis, notre espace lounge est pensé pour allier confort et plaisir.

👉 Découvrez notre carte complète ici : [Voir le menu](/Menu)

Chez **Joytime**, on ne vient pas seulement jouer… on vient aussi savourer.
`,
        },
        {
            title: "Playground",
            desc: `Notre espace dédié aux enfants propose des jeux adaptés à tous les âges, des structures gonflables aux jeux éducatifs. Les parents peuvent savourer un café en toute tranquillité pendant que les petits s'amusent en toute sécurité. Un lieu magique où l'imagination des enfants prend vie, avec des animateurs qualifiés pour garantir des moments de joie inoubliables.

---

### 🎟️ Tarifs

- **13 DT** / heure
- **20 DT** / 2 heures

### ⏰ Happy Hour

- Du **lundi au vendredi** : de **12h à 16h**
- Le **samedi et dimanche** : de **9h à 14h**

Pendant ces horaires, le tarif Happy Hour s'applique : **10 DT** la 1ère heure et **5 DT** la 2ème heure, au lieu de 13 DT et 7 DT.
`,
        },
    ],
};
