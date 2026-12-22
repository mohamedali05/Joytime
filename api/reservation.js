// Fonction serverless Vercel : POST /api/reservation
// Reçoit une demande de réservation anniversaire, la vérifie, puis l'envoie par mail.
// Remplace backend/main.py : les règles de validation sont les mêmes que là-bas
// et doivent rester alignées avec le formulaire de src/pages/Anniversaire.jsx.
import nodemailer from "nodemailer";

const FORMULES = [
    "Pack Playground",
    "Pack PlayStation",
    "Pack Tentation",
    "Pack JOYTIME",
];

// Date du jour en Tunisie, au format AAAA-MM-JJ (les serveurs Vercel sont en UTC).
function aujourdhuiEnTunisie() {
    return new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Tunis" });
}

// Vérifie les champs reçus. Renvoie { erreur } ou { reservation } (données nettoyées).
function verifierReservation(body) {
    if (!body || typeof body !== "object") {
        return { erreur: "Données de réservation manquantes." };
    }

    // Les retours à la ligne sont retirés du nom car il apparaît dans l'objet du mail.
    const nom = String(body.nom ?? "").replace(/[\r\n]+/g, " ").trim();
    const telephone = String(body.telephone ?? "").replace(/\s+/g, "");
    const date = String(body.date ?? "").trim();
    const formule = String(body.formule ?? "").trim();
    const nombrePersonnes = Number(body.nombrePersonnes);
    const message = String(body.message ?? "").trim();

    if (nom.length < 2 || nom.length > 100) {
        return { erreur: "Le nom doit contenir entre 2 et 100 caractères." };
    }

    if (!/^[0-9]{8}$/.test(telephone)) {
        return { erreur: "Le numéro de téléphone doit contenir 8 chiffres." };
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
        return { erreur: "La date de réservation est invalide." };
    }

    if (date <= aujourdhuiEnTunisie()) {
        return { erreur: "La date de réservation doit être ultérieure à aujourd'hui." };
    }

    if (!FORMULES.includes(formule)) {
        return { erreur: "La formule choisie n'existe pas." };
    }

    if (!Number.isInteger(nombrePersonnes) || nombrePersonnes < 6 || nombrePersonnes > 100) {
        return { erreur: "Le nombre de personnes doit être compris entre 6 et 100." };
    }

    if (message.length > 1000) {
        return { erreur: "Le message ne doit pas dépasser 1000 caractères." };
    }

    return {
        reservation: { nom, telephone, date, formule, nombrePersonnes, message },
    };
}

async function envoyerMailReservation(reservation) {
    const { SMTP_HOST, SMTP_PORT = "465", SMTP_USER, SMTP_PASSWORD, MAIL_TO } = process.env;

    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD || !MAIL_TO) {
        throw new Error("La configuration SMTP du serveur est incomplète.");
    }

    const port = Number(SMTP_PORT);

    const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port,
        secure: port === 465, // SSL direct sur 465, STARTTLS sinon (ex. 587)
        auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
        connectionTimeout: 15000,
    });

    const [annee, mois, jour] = reservation.date.split("-");

    await transporter.sendMail({
        from: SMTP_USER,
        to: MAIL_TO,
        subject: `Nouvelle réservation anniversaire - ${reservation.nom}`,
        text: [
            "Une nouvelle demande de réservation anniversaire a été envoyée.",
            "",
            `Nom et prénom : ${reservation.nom}`,
            `Téléphone : ${reservation.telephone}`,
            `Date souhaitée : ${jour}/${mois}/${annee}`,
            `Formule : ${reservation.formule}`,
            `Nombre de personnes : ${reservation.nombrePersonnes}`,
            "",
            "Message complémentaire :",
            reservation.message || "Aucun message complémentaire.",
        ].join("\n"),
    });
}

export default async function handler(req, res) {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({ erreur: "Méthode non autorisée." });
    }

    const { erreur, reservation } = verifierReservation(req.body);

    if (erreur) {
        return res.status(422).json({ erreur });
    }

    try {
        await envoyerMailReservation(reservation);
    } catch (error) {
        // Le détail reste dans les logs Vercel ; on ne renvoie pas les infos SMTP au navigateur.
        console.error("Erreur pendant l'envoi du mail :", error);
        return res.status(500).json({ erreur: "Le serveur n'a pas pu envoyer la réservation." });
    }

    return res.status(201).json({ message: "La demande de réservation a été envoyée." });
}
