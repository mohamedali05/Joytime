import { useState, useRef, useEffect, useCallback, useLayoutEffect } from "react";
import HTMLFlipBook from "react-pageflip";
import "../styles/menu.css";

// 8 pages portrait du menu (assets/new_menu/page_00X.webp).
// Le même jeu sert au mode livre (double-page desktop) et au carrousel mobile.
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

// Ratio réel d'une page = largeur / hauteur (3898 × 7087).
const PAGE_RATIO = 3898 / 7087;
const MIN_PAGE = 150;
const MAX_PAGE = 700;

// Mode "livre" (double-page) seulement si l'écran est large ET paysage :
// il faut la place pour deux pages lisibles côte à côte. Sinon, carrousel
// plein écran d'un panneau à la fois (bien plus lisible sur mobile/tablette
// portrait). Décision fondée sur la place réelle, pas sur un modèle d'appareil.
const wantsSpread = () =>
    window.innerWidth >= 900 && window.innerWidth >= window.innerHeight;

export default function Menu() {
    const bookRef = useRef(null);
    const stageRef = useRef(null);
    const controlsRef = useRef(null);
    const carouselRef = useRef(null);
    const [spread, setSpread] = useState(wantsSpread());
    const [dims, setDims] = useState({
        width: 330,
        height: Math.round(330 / PAGE_RATIO),
    });
    // Hauteur réellement disponible pour le livre / les panneaux
    const [availH, setAvailH] = useState(600);
    // Index de la page (ou du panneau) actuellement visible
    const [index, setIndex] = useState(0);

    const totalPages = spread ? desktopPages.length : mobilePages.length;

    // Mesure la zone disponible (définie par le flexbox CSS) et en déduit la
    // taille du contenu. Tout vient de la géométrie rendue → s'adapte à tous
    // les écrans, sans constante d'appareil.
    const measure = useCallback(() => {
        const stage = stageRef.current;
        if (!stage) return;
        const stageW = stage.clientWidth;
        const stageTop = stage.getBoundingClientRect().top;
        const controlsH = controlsRef.current?.offsetHeight ?? 56;
        const h = Math.max(200, window.innerHeight - stageTop - controlsH - 28);
        setAvailH(h);
        // Mode livre : deux pages portrait côte à côte.
        //  - largeur d'une page limitée par la moitié de la scène,
        //  - hauteur (= largeur / ratio) limitée par la hauteur dispo.
        let w = Math.min(stageW / 2, h * PAGE_RATIO, MAX_PAGE);
        w = Math.max(MIN_PAGE, Math.floor(w));
        setDims({ width: w, height: Math.floor(w / PAGE_RATIO) });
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
            scrollCarousel(-1);
        }
    };
    const goNext = () => {
        if (spread) {
            bookRef.current?.pageFlip()?.flipNext();
        } else {
            scrollCarousel(1);
        }
    };

    const scrollCarousel = (dir) => {
        const el = carouselRef.current;
        if (!el) return;
        const target = Math.min(
            Math.max(index + dir, 0),
            mobilePages.length - 1
        );
        el.scrollTo({ left: target * el.clientWidth, behavior: "smooth" });
    };

    // Suit le panneau visible dans le carrousel
    const onCarouselScroll = () => {
        const el = carouselRef.current;
        if (!el) return;
        const i = Math.round(el.scrollLeft / el.clientWidth);
        if (i !== index) setIndex(i);
    };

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
        <div className="container menu-page">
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
                                maxHeight={1600}
                                showCover={true}
                                mobileScrollSupport={true}
                                maxShadowOpacity={0.6}
                                drawShadow={true}
                                flippingTime={700}
                                usePortrait={false}
                                startPage={0}
                                className="flipbook"
                                onFlip={(e) => setIndex(e.data)}
                            >
                                {desktopPages.map((src, i) => (
                                    <div className="flip-page" key={i}>
                                        <img
                                            src={src}
                                            alt={`Menu Joytime — page ${i + 1}`}
                                            draggable={false}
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
                        <div
                            className="menu-carousel"
                            ref={carouselRef}
                            onScroll={onCarouselScroll}
                            style={{ height: availH }}
                        >
                            {mobilePages.map((src, i) => (
                                <div className="menu-slide" key={i}>
                                    <img
                                        src={src}
                                        alt={`Menu Joytime — panneau ${i + 1}`}
                                        draggable={false}
                                    />
                                </div>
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

            <div className="flip-controls" ref={controlsRef}>
                {!spread && (
                    <button
                        className="flip-nav flip-nav--bar"
                        onClick={goPrev}
                        disabled={index === 0}
                        aria-label="Panneau précédent"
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
                        aria-label="Panneau suivant"
                    >
                        ›
                    </button>
                )}
            </div>
        </div>
    );
}
