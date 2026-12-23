import { useState } from "react";
import slide2 from "../assets/anniversaires/anniversaire-slide-2.webp";
import slide3 from "../assets/anniversaires/anniversaire-slide-3.webp";
import slide4 from "../assets/anniversaires/anniversaire-slide-4.webp";
import slide5 from "../assets/anniversaires/anniversaire-slide-5.webp";
import "../styles/anniversaire.css";

export default function Anniversaire() {
    // `alt` reprend le contenu écrit sur chaque visuel : il est lu par Google
    // et par les lecteurs d'écran. Le mettre à jour si un visuel change.
    const slides = [
        {
            id: 1,
            title: "Pack Playground",
            img: slide2,
            alt: "Pack Playground, idéal pour les amateurs de sauts et d'aventures : accès d'une heure au parc trampoline et labyrinthe, chaussettes antidérapantes, mini-pizza au choix (Margherita ou Neptune), une bouteille d'eau minérale 0,5 L et une carte de jeux d'une valeur de 100 DT. Prix : 350 DT pour 10 personnes, soit 35 DT par personne.",
        },
        {
            id: 2,
            title: "Pack PlayStation",
            img: slide3,
            alt: "Pack PlayStation, la formule parfaite pour les gamers : accès de deux heures à l'espace PlayStation 5, deux mini-burgers avec frites ou une mini-pizza au choix (Margherita ou Neptune), une boisson au choix (eau 0,5 L ou soda) et une carte de jeux d'une valeur de 100 DT. Prix : 350 DT pour 10 personnes, soit 35 DT par personne.",
        },
        {
            id: 3,
            title: "Pack Tentation",
            img: slide4,
            alt: "Pack Tentation, l'offre complète pour fêter un anniversaire inoubliable : accès de deux heures au parc trampoline et labyrinthe, chaussettes antidérapantes, mini-pizza au choix (Margherita ou Neptune), une portion de frites, une boisson au choix (eau 0,5 L ou soda), une carte de jeux d'une valeur de 100 DT, décoration de fête et gâteau d'anniversaire de 20 cm (chocolat ou noisettes). Prix : 500 DT pour 10 personnes, soit 50 DT par personne.",
        },
        {
            id: 4,
            title: "Pack JOYTIME",
            img: slide5,
            alt: "Pack JOYTIME, l'expérience ultime combinant toutes nos activités : accès d'une heure au parc trampoline et labyrinthe, accès d'une heure à l'espace PlayStation 5, chaussettes antidérapantes, deux mini-burgers avec frites ou une mini-pizza au choix (Margherita ou Neptune), une boisson au choix (eau 0,5 L ou soda), une carte de jeux d'une valeur de 100 DT, décoration de fête et gâteau d'anniversaire de 20 cm (chocolat ou noisettes). Prix : 600 DT pour 10 personnes, soit 60 DT par personne.",
        },
    ];

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const minDate = tomorrow.toISOString().split("T")[0];

    const [envoiEnCours, setEnvoiEnCours] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        const form = event.target;
        const formData = new FormData(form);

        const reservation = {
            nom: formData.get("nom"),
            telephone: formData.get("telephone"),
            date: formData.get("date"),
            formule: formData.get("formule"),
            nombrePersonnes: formData.get("nombrePersonnes"),
            message: formData.get("message"),
        };

        setEnvoiEnCours(true);

        try {
            const reponse = await fetch("/api/reservation", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(reservation),
            });

            if (!reponse.ok) {
                const data = await reponse.json().catch(() => ({}));
                alert(data.erreur || "Une erreur est survenue. Merci de nous appeler directement.");
                return;
            }

            alert("Nous avons pris en compte votre réservation et nous vous contacterons d'ici peu.");
            form.reset();
        } catch {
            alert("Impossible d'envoyer la demande. Vérifiez votre connexion ou appelez-nous directement.");
        } finally {
            setEnvoiEnCours(false);
        }
    };

    return (
        <main className="anniversaire-page">
            <section className="anniversaire-header">
                <h1>Anniversaires JoyTime</h1>
                <p>
                    Fêtez l'anniversaire de votre enfant à Tunis chez JoyTime, à Aouina :
                    trampolines et labyrinthe, salle d'arcade, consoles PS5, repas et
                    gâteau, on s'occupe de tout. Nos formules pour 10 personnes
                    commencent à 350 DT (35 DT par personne).
                </p>
                <p>
                    Découvrez nos packs ci-dessous et réservez celui qui vous convient.
                </p>
            </section>

            <section className="anniversaire-slides">
                {slides.map((slide) => (
                    <article key={slide.id} className="anniversaire-slide-card">
                        <img src={slide.img} alt={slide.alt} />
                    </article>
                ))}
            </section>

            <section id="reservation-anniversaire" className="reservation-section">
                <h2>Réserver une formule anniversaire</h2>

                <form className="reservation-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="nom">Nom et prénom</label>
                        <input
                            type="text"
                            id="nom"
                            name="nom"
                            placeholder="Votre nom"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="telephone">Téléphone</label>
                        <input
                            type="tel"
                            id="telephone"
                            name="telephone"
                            placeholder="Ex : 98 785 305"
                            pattern="[0-9]{8}"
                            maxLength="8"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="date">Date souhaitée</label>
                        <input
                            type="date"
                            id="date"
                            name="date"
                            min={minDate}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="formule">Formule souhaitée</label>
                        <select id="formule" name="formule" required>
                            <option value="">Choisir une formule</option>
                            <option value="Pack Playground">Pack Playground</option>
                            <option value="Pack PlayStation">Pack PlayStation</option>
                            <option value="Pack Tentation">Pack Tentation</option>
                            <option value="Pack JOYTIME">Pack JOYTIME</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="nombrePersonnes">Nombre de personnes</label>
                        <input
                            type="number"
                            id="nombrePersonnes"
                            name="nombrePersonnes"
                            min="6"
                            max="100"
                            placeholder="Ex : 10"
                            required
                        />
                    </div>

                    <div className="form-group full-width">
                        <label htmlFor="message">Message complémentaire</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="5"
                            placeholder="Ajoutez une précision si nécessaire..."
                        />
                    </div>

                    <button
                        type="submit"
                        className="reservation-submit"
                        disabled={envoiEnCours}
                    >
                        {envoiEnCours ? "Envoi en cours…" : "Envoyer la demande"}
                    </button>
                </form>
            </section>
        </main>
    );
}