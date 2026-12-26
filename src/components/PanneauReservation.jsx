import { useEffect, useRef, useState } from "react";
import { packsAnniversaire } from "../data/packsAnniversaire";
import "../styles/panneau-reservation.css";

// Demain, à l'heure tunisienne : même règle que api/reservation.js.
function dateMinimum() {
    const demain = new Date(Date.now() + 24 * 60 * 60 * 1000);
    return demain.toLocaleDateString("en-CA", { timeZone: "Africa/Tunis" });
}

// Formulaire de réservation dans un panneau à droite (plein écran sur téléphone).
// <dialog> gère nativement la touche Échap, le focus et le fond inactif.
// Le formulaire reste monté quand on ferme : la saisie n'est pas perdue.
export default function PanneauReservation({ ouvert, formule, onFormuleChange, onFermer }) {
    const dialogRef = useRef(null);
    const confirmationRef = useRef(null);
    const [envoiEnCours, setEnvoiEnCours] = useState(false);
    const [erreur, setErreur] = useState("");
    const [envoyee, setEnvoyee] = useState(false);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (ouvert && !dialog.open) dialog.showModal();
        if (!ouvert && dialog.open) dialog.close();
    }, [ouvert]);

    useEffect(() => {
        if (envoyee) confirmationRef.current?.focus();
    }, [envoyee]);

    const handleClose = () => {
        setErreur("");
        setEnvoyee(false);
        onFermer();
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const reservation = Object.fromEntries(new FormData(event.target));

        setErreur("");
        setEnvoiEnCours(true);

        try {
            const reponse = await fetch("/api/reservation", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(reservation),
            });

            if (!reponse.ok) {
                const data = await reponse.json().catch(() => ({}));
                setErreur(data.erreur || "La demande n'a pas pu être envoyée.");
                return;
            }

            setEnvoyee(true);
        } catch {
            setErreur("Impossible d'envoyer la demande. Vérifiez votre connexion.");
        } finally {
            setEnvoiEnCours(false);
        }
    };

    return (
        <dialog
            ref={dialogRef}
            className="panneau-reservation"
            aria-labelledby="panneau-titre"
            onClose={handleClose}
            // Le contenu couvre tout le panneau : un appui sur <dialog> lui-même
            // est donc un appui sur le fond, à côté du panneau.
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) event.currentTarget.close();
            }}
        >
            <div className="panneau-contenu">
                <header className="panneau-entete">
                    <h2 id="panneau-titre">Réserver un anniversaire</h2>
                    <button
                        type="button"
                        className="panneau-fermer"
                        aria-label="Fermer"
                        onClick={() => dialogRef.current.close()}
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M5 5l14 14M19 5L5 19" />
                        </svg>
                    </button>
                </header>

                {envoyee ? (
                    <div className="panneau-confirmation">
                        <h3 ref={confirmationRef} tabIndex={-1}>Demande envoyée</h3>
                        <p>
                            Nous avons pris en compte votre réservation et nous vous
                            contacterons d'ici peu.
                        </p>
                        <button
                            type="button"
                            className="bouton-reserver"
                            onClick={() => dialogRef.current.close()}
                        >
                            Fermer
                        </button>
                    </div>
                ) : (
                    <form className="reservation-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="formule">Formule souhaitée</label>
                            <select
                                id="formule"
                                name="formule"
                                value={formule}
                                onChange={(event) => onFormuleChange(event.target.value)}
                                required
                            >
                                <option value="">Choisir une formule</option>
                                {packsAnniversaire.map((pack) => (
                                    <option key={pack.nom} value={pack.nom}>{pack.nom}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="nom">Nom et prénom</label>
                            <input
                                type="text"
                                id="nom"
                                name="nom"
                                autoComplete="name"
                                placeholder="Votre nom"
                                minLength="2"
                                maxLength="100"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="telephone">Téléphone</label>
                            {/* Espaces acceptés : l'API les retire avant de vérifier. */}
                            <input
                                type="tel"
                                id="telephone"
                                name="telephone"
                                autoComplete="tel-national"
                                placeholder="Ex : 98 785 305"
                                pattern="\s*([0-9]\s*){8}"
                                title="8 chiffres, par exemple 98 785 305"
                                required
                            />
                        </div>

                        <div className="form-ligne">
                            <div className="form-group">
                                <label htmlFor="date">Date souhaitée</label>
                                <input type="date" id="date" name="date" min={dateMinimum()} required />
                            </div>

                            <div className="form-group">
                                <label htmlFor="nombrePersonnes">Nombre de personnes</label>
                                <input
                                    type="number"
                                    id="nombrePersonnes"
                                    name="nombrePersonnes"
                                    inputMode="numeric"
                                    min="6"
                                    max="100"
                                    placeholder="Ex : 10"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Message complémentaire (facultatif)</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="3"
                                maxLength="1000"
                                placeholder="Ajoutez une précision si nécessaire..."
                            />
                        </div>

                        {erreur && (
                            <p className="reservation-erreur" role="alert">
                                {erreur} Vous pouvez aussi nous appeler au{" "}
                                <a href="tel:+21698785305">98 785 305</a>.
                            </p>
                        )}

                        <button type="submit" className="bouton-reserver" disabled={envoiEnCours}>
                            {envoiEnCours ? "Envoi en cours…" : "Envoyer la demande"}
                        </button>
                    </form>
                )}
            </div>
        </dialog>
    );
}
