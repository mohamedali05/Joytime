import { useState, useRef, useEffect, useCallback, useLayoutEffect } from "react";
import HTMLFlipBook from "react-pageflip";
import { menuPageAlts } from "../data/menuText";
import "../styles/menu.css";

// 7 pages portrait du menu (assets/new_menu/page_00X.webp).
// Le même jeu sert au mode livre (double-page desktop) et à la lecture
// verticale (mobile/tablette portrait).
const pageModules = import.meta.glob("../assets/new_menu/*.webp", {
    eager: true,
    import: "default",
});

const sortModules = (modules) =>
    Object.keys(modules)
        .sort()
        .map((path) => modules[path]);

const pages = sortModules(pageModules);
const desktopPages = pages;
const mobilePages = pages;

// Chargement : la page 1 est téléchargée seule, en priorité. Les autres ne
// reçoivent leur `src` qu'une fois la page 1 chargée (`loading="lazy"` ne
// suffit pas : dans le livre, le navigateur les juge « proches » et
// les télécharge toutes d'emblée) → la première page s'affiche au plus vite.
const imgProps = (src, i, firstLoaded, onFirstLoad) =>
    i === 0
        ? { src, fetchPriority: "high", onLoad: onFirstLoad }
        : { src: firstLoaded ? src : undefined, decoding: "async" };

// Ratio réel d'une page = largeur / hauteur (format fini du PDF
// src/data/Menu_Joytime.pdf : 467,7 × 850,4 pt → images 1600 × 2909 px).
const PAGE_RATIO = 0.55;
const MIN_PAGE = 150;
// Largeur d'une page en mode livre : assez grande pour lire le texte sans
// zoomer. Le livre dépasse alors la hauteur de l'écran → on fait défiler la
// page pour le lire (flèches et compteur restent visibles, voir menu.css).
const MAX_PAGE = 720;

// Mode "livre" (double-page) seulement si l'écran est large ET paysage :
// il faut la place pour deux pages lisibles côte à côte. Sinon, lecture
// verticale : pages pleine largeur empilées, on fait défiler au doigt (les
// pages, très hautes et étroites, seraient illisibles affichées en entier).
// Décision fondée sur la place réelle, pas sur un modèle d'appareil.
const wantsSpread = () =>
    window.innerWidth >= 900 && window.innerWidth >= window.innerHeight;

export default function Menu() {
    const bookRef = useRef(null);
    const stageRef = useRef(null);
    const listRef = useRef(null);
    const [spread, setSpread] = useState(wantsSpread());
    const [dims, setDims] = useState({
        width: 330,
        height: Math.round(330 / PAGE_RATIO),
    });
    // Index de la page actuellement visible
    const [index, setIndex] = useState(0);

    const totalPages = spread ? desktopPages.length : mobilePages.length;

    // Les pages suivantes se chargent une fois la page 1 affichée
    // (ou après 2 s au plus tard, par sécurité).
    const [firstLoaded, setFirstLoaded] = useState(false);
    const onFirstLoad = useCallback(() => setFirstLoaded(true), []);
    useEffect(() => {
        const t = setTimeout(onFirstLoad, 2000);
        return () => clearTimeout(t);
    }, [onFirstLoad]);

    // Mesure la zone disponible (définie par le flexbox CSS) et en déduit la
    // taille du livre. Tout vient de la géométrie rendue → s'adapte à tous
    // les écrans, sans constante d'appareil.
    const measure = useCallback(() => {
        const stage = stageRef.current;
        if (!stage) return;
        // Mode livre : deux pages portrait côte à côte, la largeur d'une page
        // limitée par la moitié de la scène et par MAX_PAGE. La hauteur suit
        // (= largeur / ratio), même si elle dépasse l'écran : avec des pages
        // aussi étroites, tout faire tenir en hauteur les rend illisibles.
        let w = Math.min(stage.clientWidth / 2, MAX_PAGE);
        w = Math.max(MIN_PAGE, Math.floor(w));
        const h = Math.floor(w / PAGE_RATIO);
        setDims((d) =>
            d.width === w && d.height === h ? d : { width: w, height: h }
        );
    }, []);

    const applyMode = useCallback(() => {
        const next = wantsSpread();
        setSpread((prev) => {
            if (prev !== next) setIndex(0);
            return next;
        });
        measure();
    }, [measure]);

    useLayoutEffect(() => {
        // Le ResizeObserver déclenche applyMode dès l'observation (taille
        // initiale) puis à chaque changement de taille du stage.
        const ro = new ResizeObserver(() => applyMode());
        if (stageRef.current) ro.observe(stageRef.current);
        window.addEventListener("resize", applyMode);
        window.addEventListener("orientationchange", applyMode);
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", applyMode);
            window.removeEventListener("orientationchange", applyMode);
        };
    }, [applyMode]);

    // ---- Navigation ----
    const goPrev = () => {
        if (spread) {
            bookRef.current?.pageFlip()?.flipPrev();
        } else {
            scrollToPage(index - 1);
        }
    };
    const goNext = () => {
        if (spread) {
            bookRef.current?.pageFlip()?.flipNext();
        } else {
            scrollToPage(index + 1);
        }
    };

    const scrollToPage = (target) => {
        const i = Math.min(Math.max(target, 0), mobilePages.length - 1);
        listRef.current?.children[i]?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    // Lecture verticale : la page courante est celle qui traverse le milieu
    // de l'écran.
    useEffect(() => {
        if (spread || !listRef.current) return;
        const io = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => {
                    if (e.isIntersecting) setIndex(Number(e.target.dataset.index));
                }),
            { rootMargin: "-50% 0px -50% 0px" }
        );
        [...listRef.current.children].forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, [spread]);

    // Navigation clavier (les deux modes)
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "ArrowLeft") goPrev();
            else if (e.key === "ArrowRight") goNext();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    });

    // Libellé cohérent avec ce qui est réellement affiché.
    const pageLabel = () => {
        if (!spread || index === 0) {
            return `Page ${Math.min(index + 1, totalPages)} / ${totalPages}`;
        }
        const left = index + 1;
        const right = index + 2;
        if (right > totalPages) {
            return `Page ${Math.min(left, totalPages)} / ${totalPages}`;
        }
        return `Pages ${left}-${right} / ${totalPages}`;
    };

    return (
        <div className={`container menu-page${spread ? "" : " menu-page--list"}`}>
            <div className="flipbook-area">
                {spread && (
                    <button
                        className="flip-nav flip-nav--side"
                        onClick={goPrev}
                        disabled={index === 0}
                        aria-label="Page précédente"
                    >
                        ‹
                    </button>
                )}

                <div className="flipbook-stage" ref={stageRef}>
                    {spread ? (
                        <>
                            <HTMLFlipBook
                                key={`${dims.width}x${dims.height}`}
                                ref={bookRef}
                                width={dims.width}
                                height={dims.height}
                                size="fixed"
                                minWidth={MIN_PAGE}
                                maxWidth={MAX_PAGE}
                                minHeight={MIN_PAGE}
                                maxHeight={2400}
                                showCover={true}
                                mobileScrollSupport={true}
                                maxShadowOpacity={0.6}
                                drawShadow={true}
                                flippingTime={700}
                                usePortrait={false}
                                // Le livre est recréé quand sa taille change (key) :
                                // il rouvre à la page en cours, pas à la couverture.
                                startPage={index}
                                className="flipbook"
                                onFlip={(e) => {
                                    setIndex(e.data);
                                    // Après avoir tourné la page, revenir en
                                    // haut du livre si on l'avait fait défiler.
                                    const top =
                                        stageRef.current?.getBoundingClientRect().top;
                                    if (top < 0)
                                        stageRef.current.scrollIntoView({
                                            behavior: "smooth",
                                        });
                                }}
                            >
                                {desktopPages.map((src, i) => (
                                    <div className="flip-page" key={i}>
                                        <img
                                            alt={menuPageAlts[i] ?? `Menu Joytime — page ${i + 1}`}
                                            draggable={false}
                                            {...imgProps(src, i, firstLoaded, onFirstLoad)}
                                        />
                                    </div>
                                ))}
                            </HTMLFlipBook>
                            {/* Ombrage central : la reliure entre les deux pages */}
                            {index > 0 && index < totalPages - 1 && (
                                <div
                                    className="book-gutter"
                                    style={{ height: dims.height }}
                                />
                            )}
                        </>
                    ) : (
                        <div className="menu-list" ref={listRef}>
                            {mobilePages.map((src, i) => (
                                <img
                                    key={i}
                                    data-index={i}
                                    alt={menuPageAlts[i] ?? `Menu Joytime — page ${i + 1}`}
                                    draggable={false}
                                    {...imgProps(src, i, firstLoaded, onFirstLoad)}
                                    {...(i > 0 && { loading: "lazy" })}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {spread && (
                    <button
                        className="flip-nav flip-nav--side"
                        onClick={goNext}
                        disabled={index >= totalPages - 1}
                        aria-label="Page suivante"
                    >
                        ›
                    </button>
                )}
            </div>

            <div className="flip-controls">
                {!spread && (
                    <button
                        className="flip-nav flip-nav--bar"
                        onClick={goPrev}
                        disabled={index === 0}
                        aria-label="Page précédente"
                    >
                        ‹
                    </button>
                )}
                <span className="flip-counter">{pageLabel()}</span>
                {!spread && (
                    <button
                        className="flip-nav flip-nav--bar"
                        onClick={goNext}
                        disabled={index >= totalPages - 1}
                        aria-label="Page suivante"
                    >
                        ›
                    </button>
                )}
            </div>
        </div>
    );
}
