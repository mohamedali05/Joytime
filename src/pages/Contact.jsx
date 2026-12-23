import whatsapp from "../assets/social_media/whatsapp.svg";
import facebook from "../assets/social_media/facebook.svg";
import instagram from "../assets/social_media/instagram.svg";
import tiktok from "../assets/social_media/tiktok.svg";
import location from "../assets/social_media/location.svg";

export default function Contact() {
    const contacts = [
        {
            title: "Adresse",
            description: "59 Avenue Khaled Ibn El Walid, Aouina, Tunis 2045",
            action: "Voir l'itinéraire sur Google Maps",
            href: "https://www.google.com/maps/search/?api=1&query=JoyTime%2C%2059%20Avenue%20Khaled%20Ibn%20El%20Walid%2C%20Aouina%202045%2C%20Tunis",
            icon: location,
            wide: true,
        },
        {
            title: "WhatsApp",
            description: "98 785 305",
            href: "https://wa.me/21698785305",
            icon: whatsapp,
        },
        {
            title: "Facebook",
            description: "JoyTime Tunisie",
            href: "https://www.facebook.com/JoyTime.Tunisie/",
            icon: facebook,
        },
        {
            title: "Instagram",
            description: "@joytime_tunisie",
            href: "https://www.instagram.com/joytime_tunisie/",
            icon: instagram,
        },
        {
            title: "TikTok",
            description: "@joytime_tunisie",
            href: "https://www.tiktok.com/@joytime_tunisie?lang=fr",
            icon: tiktok,
        },
    ];

    return (
        <main className="container contact-page">
            <section className="contact-header">
                <h1>Nous contacter</h1>
                <p>
                    Venez nous rendre visite à Aouina, retrouvez-nous sur les réseaux
                    ou écrivez-nous directement sur WhatsApp. Nous sommes à votre
                    disposition pour répondre à toutes vos questions.
                </p>
            </section>

            <section className="contact-grid">
                {contacts.map((contact) => (
                    <a
                        key={contact.title}
                        className={`contact-card contact-link${contact.wide ? " contact-card-wide" : ""}`}
                        href={contact.href}
                        target="_blank"
                        rel="noreferrer"
                    >
                        <img src={contact.icon} alt={`${contact.title} icon`} />
                        <div>
                            <h2>{contact.title}</h2>
                            <p>{contact.description}</p>
                            {contact.action && (
                                <span className="contact-action">{contact.action} →</span>
                            )}
                        </div>
                    </a>
                ))}
            </section>
        </main>
    );
}
