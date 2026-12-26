import { useState } from "react";
import PanneauReservation from "../components/PanneauReservation";
import { packsAnniversaire, packsDonneesStructurees } from "../data/packsAnniversaire";
import "../styles/anniversaire.css";

export default function Anniversaire() {
    const [panneauOuvert, setPanneauOuvert] = useState(false);
    const [formule, setFormule] = useState("");

    const reserver = (nomPack) => {
        setFormule(nomPack);
        setPanneauOuvert(true);
    };

    return (
        <main className="anniversaire-page">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(packsDonneesStructurees) }}
            />

            <header className="anniversaire-header">
                <h1>Anniversaires JoyTime</h1>
                <p>
                    Fêtez l'anniversaire de votre enfant à Tunis chez JoyTime, à Aouina :
                    trampolines et labyrinthe, salle d'arcade, consoles PS5 et repas,
                    avec gâteau et décoration dans les packs les plus complets.
                    À partir de 350 DT pour 10 personnes, soit 35 DT par personne.
                </p>
            </header>

            <div className="packs">
                {packsAnniversaire.map((pack) => (
                    <article
                        key={pack.nom}
                        className={`pack ${pack.misEnAvant ? "pack-en-avant" : ""}`}
                        style={{ "--pack-couleur": pack.couleur }}
                    >
                        <div className="pack-photo">
                            <img
                                src={pack.photo}
                                alt={pack.photoAlt}
                                style={{ objectPosition: pack.photoCadrage }}
                            />
                            {pack.misEnAvant && (
                                <span className="pack-badge">{pack.misEnAvant}</span>
                            )}
                        </div>

                        <div className="pack-titre">
                            <h2>{pack.nom}</h2>
                            <p>{pack.accroche}</p>
                        </div>

                        <p className="pack-prix">
                            <strong>
                                {pack.prix} DT <span>pour 10 personnes</span>
                            </strong>
                            soit {pack.prixParPersonne} DT par personne
                        </p>

                        <ul className="pack-inclus">
                            {pack.inclus.map(({ icone, texte }) => (
                                <li key={texte}>
                                    <span aria-hidden="true">{icone}</span>
                                    {texte}
                                </li>
                            ))}
                        </ul>

                        <button
                            type="button"
                            className="bouton-reserver"
                            aria-label={`Réserver le ${pack.nom}`}
                            onClick={() => reserver(pack.nom)}
                        >
                            Réserver
                        </button>
                    </article>
                ))}
            </div>

            <PanneauReservation
                ouvert={panneauOuvert}
                formule={formule}
                onFormuleChange={setFormule}
                onFermer={() => setPanneauOuvert(false)}
            />
        </main>
    );
}
