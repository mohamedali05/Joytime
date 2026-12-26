import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import "../styles/card.css";

export default function Card({ title, img, desc }) {
    const images = Array.isArray(img) ? img : [img];
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [visible, setVisible] = useState(false);
    const cardRef = useRef(null);
    const trackRef = useRef(null);

    // Le défilement de la bande de photos (doigt, flèches ou points) est la
    // seule source de vérité : l'index courant en est déduit.
    const goToImage = (index) => {
        const track = trackRef.current;
        const target = (index + images.length) % images.length;
        track.scrollTo({ left: target * track.clientWidth });
    };

    const handleScroll = () => {
        const { scrollLeft, clientWidth } = trackRef.current;
        if (clientWidth > 0) setCurrentImageIndex(Math.round(scrollLeft / clientWidth));
    };

    useEffect(() => {
        const element = cardRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    //observer.unobserve(entry.target);
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={cardRef} className={`card card--hidden ${visible ? "card--visible" : ""}`}>
            <div className="card-image-container">
                <div ref={trackRef} className="card-image-track" onScroll={handleScroll}>
                    {/* Photos chargées dès que la carte apparaît, pour être prêtes au glissement */}
                    {images.map((src) => (
                        <img key={src} loading={visible ? "eager" : "lazy"} src={src} alt={title} />
                    ))}
                </div>
                {images.length > 1 && (
                    <>
                        <button className="arrow arrow-left" aria-label="Photo précédente" onClick={() => goToImage(currentImageIndex - 1)}>
                            ‹
                        </button>
                        <button className="arrow arrow-right" aria-label="Photo suivante" onClick={() => goToImage(currentImageIndex + 1)}>
                            ›
                        </button>
                        <div className="image-indicators">
                            {images.map((_, index) => (
                                <span
                                    key={index}
                                    className={`indicator ${index === currentImageIndex ? 'active' : ''}`}
                                    onClick={() => goToImage(index)}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
            <div className="card-content">
                <h2>{title}</h2>
                <div className="card-description"><ReactMarkdown>{desc}</ReactMarkdown></div>
            </div>
        </div>
    );
}