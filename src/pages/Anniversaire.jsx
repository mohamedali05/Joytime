import { useEffect, useRef, useState } from "react";
import slide2 from "../assets/anniversaires/anniversaire-slide-2.webp";
import slide3 from "../assets/anniversaires/anniversaire-slide-3.webp";
import slide4 from "../assets/anniversaires/anniversaire-slide-4.webp";
import slide5 from "../assets/anniversaires/anniversaire-slide-5.webp";
import "../styles/anniversaire.css";

export default function Anniversaire() {
    const [isReservationVisible, setReservationVisible] = useState(false);
    const reservationRef = useRef(null);

    const slides = [
        {
            id: 1,
            title: "Pack Playground",
            img: slide2,
        },
        {
            id: 2,
            title: "Pack PlayStation",
            img: slide3,
        },
        {
            id: 3,
            title: "Pack Tentation",
            img: slide4,
        },
        {
            id: 4,
            title: "Pack JOYTIME",
            img: slide5,
        },
    ];

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const minDate = tomorrow.toISOString().split("T")[0];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setReservationVisible(entry.isIntersecting),
            {
                root: null,
                threshold: 0.2,
            }
        );

        if (reservationRef.current) {
            observer.observe(reservationRef.current);
        }

        return () => {
            observer.disconnect();
        };
    }, []);

    const handleSubmit = (event) => {
        event.preventDefault();

        const formData = new FormData(event.target);

        const reservation = {
            nom: formData.get("nom"),
            telephone: formData.get("telephone"),
            date: formData.get("date"),
            formule: formData.get("formule"),
            nombrePersonnes: formData.get("nombrePersonnes"),
            message: formData.get("message"),
        };

        console.log("Réservation anniversaire :", reservation);

        alert("Nous avons pris en compte votre réservation et nous vous contacterons d'ici peu.");
        event.target.reset();
    };

    return (
        <main className="anniversaire-page">
            {!isReservationVisible && (
                <a href="#reservation-anniversaire" className="reserve-floating-btn">
                    Réserver
                </a>
            )}

            <section className="anniversaire-header">
                <h1>Anniversaires JoyTime</h1>
                <p>
                    Découvrez nos formules anniversaire et réservez celle qui vous convient.
                </p>
            </section>

            <section className="anniversaire-slides">
                {slides.map((slide) => (
                    <article key={slide.id} className="anniversaire-slide-card">
                        <img src={slide.img} alt={slide.title} />
                    </article>
                ))}
            </section>

            <section id="reservation-anniversaire" ref={reservationRef} className="reservation-section">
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
                            placeholder="Ex : 98 785 314"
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

                    <button type="submit" className="reservation-submit">
                        Envoyer la demande
                    </button>
                </form>
            </section>
        </main>
    );
}