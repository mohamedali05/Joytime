import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import "../styles/card.css";

export default function Card({ title, img, desc }) {
    const images = Array.isArray(img) ? img : [img];
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const cardRef = useRef(null);

    const nextImage = () => {
        setCurrentImageIndex((prevIndex) =>
            prevIndex === images.length - 1 ? 0 : prevIndex + 1
        );
    };
    useEffect(() => {
        const element = cardRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("card--visible");
                    //observer.unobserve(entry.target);
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    const prevImage = () => {
        setCurrentImageIndex((prevIndex) =>
            prevIndex === 0 ? images.length - 1 : prevIndex - 1
        );
    };

    return (
        <div ref={cardRef} className="card card--hidden">
            <div className="card-image-container">
                <img src={images[currentImageIndex]} alt={title} />
                {images.length > 1 && (
                    <>
                        <button className="arrow arrow-left" onClick={prevImage}>
                            ‹
                        </button>
                        <button className="arrow arrow-right" onClick={nextImage}>
                            ›
                        </button>
                        <div className="image-indicators">
                            {images.map((_, index) => (
                                <span
                                    key={index}
                                    className={`indicator ${index === currentImageIndex ? 'active' : ''}`}
                                    onClick={() => setCurrentImageIndex(index)}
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