import { useEffect, useRef, useState } from "react";
import "../styles/hero-montage.css";
// Montage d'extraits des reels Instagram (itération v4, voir montage/JOURNAL.md), coupé sur la
// musique « Sports - Sport Rock » de JonasBlakewood (Pixabay Content License, usage commercial
// libre, attribution non requise).
import videoOrdi from "../assets/video/montage-ordi.mp4";
import videoMobile from "../assets/video/montage-mobile.mp4";
import posterOrdi from "../assets/video/montage-ordi.webp";
import posterMobile from "../assets/video/montage-mobile.webp";
import finOrdi from "../assets/video/montage-ordi-fin.webp";
import finMobile from "../assets/video/montage-mobile-fin.webp";
// Logo néon détouré (fond transparent) pour l'écran de fin sur fond noir.
import logoNeon from "../assets/Joytime_logo_neon.webp";

// Même seuil que le reste du site : écran plus haut que large = version verticale.
const REQUETE_PORTRAIT = "(max-aspect-ratio: 1/1)";
const REQUETE_CALME = "(prefers-reduced-motion: reduce)";
// Instant (en secondes) de l'impact final de la musique : le titre arrive dessus.
const IMPACT = 20.1;

const correspond = (requete) => typeof window !== "undefined" && !!window.matchMedia?.(requete).matches;
const ecoute = (requete, rappel) => {
    if (typeof window === "undefined" || !window.matchMedia) return () => {};
    const mq = window.matchMedia(requete);
    const surChangement = () => rappel(mq.matches);
    mq.addEventListener("change", surChangement);
    return () => mq.removeEventListener("change", surChangement);
};

/**
 * En-tête de la page d'accueil : montage d'ambiance (arcades, parc, zone PS5, café)
 * joué une seule fois. Sur l'impact final de la musique, l'image passe au noir (flash blanc
 * qui retombe) : le titre et la description apparaissent à gauche et le logo à droite.
 * Lecture automatique sans son (règle des navigateurs) ; le bouton son relance
 * le montage depuis le début avec la musique.
 * Avec « moins d'animations » : écran de fin (noir, logo et texte) affiché directement.
 */
export default function HeroMontage({ title, description, text }) {
    const videoRef = useRef(null);
    const [portrait, setPortrait] = useState(() => correspond(REQUETE_PORTRAIT));
    const [calme, setCalme] = useState(() => correspond(REQUETE_CALME));
    const [son, setSon] = useState(false);
    const [fin, setFin] = useState(false);

    useEffect(() => ecoute(REQUETE_PORTRAIT, setPortrait), []);
    useEffect(() => ecoute(REQUETE_CALME, setCalme), []);

    // Si le navigateur bloque la lecture automatique, on affiche directement le titre.
    useEffect(() => {
        const v = videoRef.current;
        if (calme || !v) return;
        v.play()?.catch(() => setFin(true));
    }, [calme, portrait]);

    // Surveille la lecture image par image (timeupdate est trop lent pour tomber
    // pile sur l'impact) tant que le titre n'est pas affiché.
    useEffect(() => {
        if (calme || fin) return undefined;
        let id;
        const verifie = () => {
            const v = videoRef.current;
            if (v && v.currentTime >= IMPACT) setFin(true);
            else id = requestAnimationFrame(verifie);
        };
        id = requestAnimationFrame(verifie);
        return () => cancelAnimationFrame(id);
    }, [calme, fin, portrait]);

    const src = portrait ? videoMobile : videoOrdi;
    const poster = portrait ? posterMobile : posterOrdi;
    const imageFin = portrait ? finMobile : finOrdi;

    // Si l'écran change d'orientation après la fin, la nouvelle vidéo reste sur sa dernière image.
    const onLoadedMetadata = (e) => {
        if (!fin) return;
        const v = e.currentTarget;
        v.pause();
        v.currentTime = Math.max(0, v.duration - 0.05);
    };

    const toggleSon = () => {
        const v = videoRef.current;
        if (!v) return;
        if (son) {
            v.muted = true;
            setSon(false);
            return;
        }
        // Avec le son, on reprend depuis le début pour entendre toute la montée.
        v.muted = false;
        v.currentTime = 0;
        setFin(false);
        setSon(true);
        v.play().catch(() => {});
    };

    return (
        <section className={`hero-montage${fin || calme ? " is-fin" : ""}`} aria-label={text.label}>
            {calme ? (
                <img className="hm-media" src={imageFin} alt="" />
            ) : (
                <video
                    ref={videoRef}
                    key={src}
                    className="hm-media"
                    src={src}
                    poster={poster}
                    autoPlay
                    muted
                    playsInline
                    preload="auto"
                    onLoadedMetadata={onLoadedMetadata}
                    onTimeUpdate={(e) => {
                        if (!fin && e.currentTarget.currentTime >= IMPACT) setFin(true);
                    }}
                    onEnded={() => setFin(true)}
                    onError={() => setFin(true)}
                    aria-hidden="true"
                />
            )}
            <img className="hm-logo" src={logoNeon} alt="JoyTime" />

            <div className="hm-content">
                <h1>
                    {title.map((line, index) => (
                        <span key={index} className="hm-ligne" style={{ "--i": index }}>
                            {line}
                        </span>
                    ))}
                </h1>
                <p>{description}</p>
            </div>

            {!calme && (
                <button
                    type="button"
                    className="hm-sound"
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
