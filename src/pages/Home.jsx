import Card from "../components/Card";
import HeroMontage from "../components/HeroMontage";
import { homeText } from "../data/homeText";
import ReactMarkdown from "react-markdown";
import { Link } from "react-router-dom";
import "../styles/home.css";

// Lien Markdown : navigation interne via le routeur (pas de rechargement),
// lien externe classique sinon.
function MarkdownLink({ href = "", children }) {
    return href.startsWith("/") ? <Link to={href}>{children}</Link> : <a href={href}>{children}</a>;
}
import playstation1 from "../assets/playstation_1.webp";
import playstation2 from "../assets/playstation_2.webp";
import playstation3 from "../assets/playstation_3.webp";
import playstation4 from "../assets/playstation_4.webp";
import arcade1 from "../assets/arcade_1.webp";
import arcade2 from "../assets/arcade_2.webp";
import arcade3 from "../assets/arcade_3.webp";
import arcade4 from "../assets/arcade_4.webp";
import playground1 from "../assets/playground_1.webp";
import playground2 from "../assets/playground_2.webp";
import playground3 from "../assets/playground_3.webp";
import playground4 from "../assets/playground_4.webp";
import cafe1 from "../assets/cafe_1.webp";
import cafe2 from "../assets/cafe_2.webp";
import cafe3 from "../assets/cafe_3.webp";
import cafe4 from "../assets/cafe_4.webp";


export default function Home() {
    const ps5Images = [playstation1, playstation2, playstation3, playstation4];
    const arcade = [arcade1, arcade2, arcade3, arcade4];
    const playground = [playground1, playground2, playground3, playground4];
    const cafe = [cafe1, cafe2, cafe3, cafe4];
    const { heroTitle, heroDescription, montage, presentation, servicesTitle, cards } = homeText;
    const cardsImages = [ps5Images, arcade, cafe, playground];

    return (
        <div>
            {/* HERO : montage vidéo d'ambiance (extraits des reels Instagram) */}
            <HeroMontage title={heroTitle} description={heroDescription} text={montage} />

            {/* CONTENU */}
            <div className="container">
                {/* Présentation (texte lu par Google : quartier, activités, anniversaires) */}
                <section className="home-intro">
                    <h2 className="section-title">{presentation.title}</h2>
                    <div className="home-intro-text">
                        <ReactMarkdown components={{ a: MarkdownLink }}>
                            {presentation.text}
                        </ReactMarkdown>
                    </div>
                </section>

                <h2 className="section-title">{servicesTitle}</h2>
                <div className="cards-grid">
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
        </div>
    );
}