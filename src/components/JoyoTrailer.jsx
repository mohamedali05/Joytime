import { Fragment, useEffect, useRef, useState } from "react";
import "../styles/joyo-trailer.css";
import video from "../assets/video/joyo-tunis.mp4";
import posterDebut from "../assets/video/joyo-tunis-debut.webp";
import posterFin from "../assets/video/joyo-tunis-fin.webp";

// Moments clés (en secondes) : début de la voix off (le bandeau écrit apparaît)
// et arrivée de JOYO devant la façade (le texte d'accueil apparaît).
const VOIX = 3;
const ARRIVEE = 7.6;

const reduitAnimations = () =>
    typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Bandeau d'accueil : vidéo de 10 s générée par IA (JOYO se promène dans une rue
 * de Tunis au coucher du soleil et s'arrête devant une salle d'arcade).
 * Lecture automatique sans son (règle des navigateurs), une seule fois, puis
 * arrêt sur la dernière image avec le texte d'accueil par-dessus.
 * Le bouton son relance la vidéo depuis le début avec la voix et la musique.
 * Avec « moins d'animations » : image finale fixe et texte directement.
 */
export default function JoyoTrailer({ title, description, text }) {
    const videoRef = useRef(null);
    const [statique] = useState(reduitAnimations);
    const [fin, setFin] = useState(statique);
    const [bande, setBande] = useState(statique);
    const [son, setSon] = useState(false);

    useEffect(() => {
        const v = videoRef.current;
        if (!v || statique) return;
        // Certains navigateurs ignorent l'attribut autoplay sur un rendu React.
        v.play().catch(() => {
            setBande(true);
            setFin(true);
        });
    }, [statique]);

    const onTimeUpdate = (e) => {
        const t = e.currentTarget.currentTime;
        if (!bande && t >= VOIX) setBande(true);
        if (!fin && t >= ARRIVEE) setFin(true);
    };

    const toggleSon = () => {
        const v = videoRef.current;
        if (!v) return;
        if (!son) {
            v.currentTime = 0;
            v.muted = false;
            setFin(false);
            setBande(false);
            setSon(true);
            v.play().catch(() => {});
        } else {
            v.muted = true;
            setSon(false);
        }
    };

    return (
        <section className={`hero-trailer${bande ? " is-bande" : ""}${fin ? " is-fin" : ""}`} aria-label={text.label}>
            {statique ? (
                <img className="ht-media" src={posterFin} alt="" />
            ) : (
                <video
                    ref={videoRef}
                    className="ht-media"
                    src={video}
                    poster={posterDebut}
                    muted
                    playsInline
                    autoPlay
                    preload="auto"
                    onTimeUpdate={onTimeUpdate}
                    onEnded={() => setFin(true)}
                    aria-hidden="true"
                />
            )}

            {!statique && (
                <p key={son ? "son" : "muet"} className="ht-caption" aria-hidden="true">{text.lieu}</p>
            )}

            <div className="ht-veil" />
            <div className="ht-text">
                <h1>
                    {title.map((line, index) => (
                        <span key={index}>
                            {line}
                            {index < title.length - 1 ? <br /> : null}
                        </span>
                    ))}
                </h1>
                <p>{description}</p>
            </div>

            {/* Bandeau écrit qui défile (contenu doublé pour une boucle sans saut) */}
            <div className="ht-bandeau">
                <div className="ht-bandeau-piste">
                    {[0, 1].map((copie) => (
                        <p key={copie} className="ht-bandeau-groupe" aria-hidden={copie === 1 || undefined}>
                            {text.bandeau.map(({ texte, lang }, i) => (
                                <Fragment key={i}>
                                    <span className="ht-bandeau-msg" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
                                        {texte}
                                    </span>
                                    <span className="ht-bandeau-sep" aria-hidden="true">★</span>
                                </Fragment>
                            ))}
                        </p>
                    ))}
                </div>
            </div>

            {!statique && (
                <button
                    type="button"
                    className="ht-sound"
                    aria-pressed={son}
                    aria-label={son ? text.couperSon : text.activerSon}
                    title={son ? text.couperSon : text.activerSon}
                    onClick={toggleSon}
                >
                    {son ? "🔊" : "🔈"}
                </button>
            )}
        </section>
    );
}
