import gmail from "../assets/social_media/gmail.png";
import whatsapp from "../assets/social_media/whatsapp.svg";
import facebook from "../assets/social_media/facebook.svg";
import instagram from "../assets/social_media/instagram.svg";
import tiktok from "../assets/social_media/tiktok.svg";

export default function Contact() {
    const contacts = [
        {
            title: "WhatsApp",
            description: "98 785 314",
            href: "https://wa.me/21698785314",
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
                    Retrouvez-nous sur les réseaux ou écrivez-nous directement par email
                    ou WhatsApp. Nous sommes à votre disposition pour répondre à toutes
                    vos questions.
                </p>
            </section>

            <section className="contact-grid">
                {contacts.map((contact) => (
                    <a
                        key={contact.title}
                        className="contact-card contact-link"
                        href={contact.href}
                        target="_blank"
                        rel="noreferrer"
                    >
                        <img src={contact.icon} alt={`${contact.title} icon`} />
                        <div>
                            <h2>{contact.title}</h2>
                            <p>{contact.description}</p>
                        </div>
                    </a>
                ))}
            </section>
        </main>
    );
}
