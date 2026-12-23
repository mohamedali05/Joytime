import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { seoText, SITE_URL } from "../data/seoText";

// Met à jour la balise <meta> existante de index.html (ou la crée si absente).
function setTag(selector, attr, value, create) {
    let el = document.head.querySelector(selector);
    if (!el) {
        el = create();
        document.head.appendChild(el);
    }
    el.setAttribute(attr, value);
}

function meta(key, keyAttr, content) {
    setTag(`meta[${keyAttr}="${key}"]`, "content", content, () => {
        const el = document.createElement("meta");
        el.setAttribute(keyAttr, key);
        return el;
    });
}

// Applique le titre, la description et l'adresse officielle (canonical) de la
// page affichée. Les valeurs sont dans data/seoText.js.
export default function Seo() {
    const { pathname } = useLocation();

    useEffect(() => {
        const page = seoText[pathname] ?? seoText["/"];
        const url = SITE_URL + (seoText[pathname] ? pathname : "/");

        document.title = page.title;
        meta("description", "name", page.description);
        meta("og:title", "property", page.title);
        meta("og:description", "property", page.description);
        meta("og:url", "property", url);
        setTag('link[rel="canonical"]', "href", url, () => {
            const el = document.createElement("link");
            el.setAttribute("rel", "canonical");
            return el;
        });
    }, [pathname]);

    return null;
}
