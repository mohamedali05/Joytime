import { useEffect, useRef } from "react";
import Card from "../components/Card";
import { homeText } from "../data/homeText";
import logo from "../assets/Joytime_logo.jpg";
import playstation1 from "../assets/playstation_1.jpg";
import playstation3 from "../assets/playstation_3.jpg";
import arcade1 from "../assets/arcade_1.jpg";
import arcade2 from "../assets/arcade_2.jpg";
import arcade3 from "../assets/arcade_3.jpg";
import playground1 from "../assets/playground_1.png";
import playground2 from "../assets/playground_2.JPG";
import playground3 from "../assets/playground_3.JPG";
import cafe1 from "../assets/cafe_1.jpg";
import cafe2 from "../assets/cafe_2.JPG";
import cafe3 from "../assets/cafe_3.JPG";
import cafe4 from "../assets/cafe_4.PNG";


export default function Home() {
    const ps5Images = [playstation1, playstation3];
    const arcade = [arcade1, arcade2, arcade3];
    const playground = [playground1, playground2, playground3];
    const cafe = [cafe1, cafe2, cafe3, cafe4];
    const { heroTitle, heroDescription, servicesTitle, cards } = homeText;
    const cardsImages = [ps5Images, arcade, cafe, playground];

    const heroRef = useRef(null);

    useEffect(() => {
        const heroElement = heroRef.current;
        if (!heroElement) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    heroElement.classList.add("hero--visible");
                    observer.unobserve(heroElement);
                }
            },
            { threshold: 0.1 }
        );

        observer.observe(heroElement);
        return () => observer.disconnect();
    }, []);

    return (
        <div>
            {/* HERO */}
            <div ref={heroRef} className="hero hero--hidden">
                <img src={logo} alt="Joytime Logo" className="hero-image" />
                <div className="hero-overlay" />
                <div className="hero-content">
                    <h1>
                        {heroTitle.map((line, index) => (
                            <span key={index}>
                                {line}
                                {index < heroTitle.length - 1 ? <br /> : null}
                            </span>
                        ))}
                    </h1>

                    <p>{heroDescription}</p>
                </div>
            </div>

            {/* CONTENU */}
            <div className="container">
                <h2 className="section-title">{servicesTitle}</h2>
                {cards.map((card, index) => (
                    <Card
                        key={card.title}
                        title={card.title}
                        img={cardsImages[index]}
                        desc={card.desc}
                    />
                ))}
            </div>
        </div>
    );
}