import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/JOYO.webp";
import logoJoytime from "../assets/Joytime_logo_neon_navbar.webp";
import "../styles/navbar.css";

export default function Navbar() {
    const location = useLocation();
    const [open, setOpen] = useState(false);

    const close = () => setOpen(false);
    const isActive = (path) => (location.pathname === path ? "active" : "");

    return (
        <nav className="navbar">
            <Link to="/" className="logo-link" onClick={close}>
                <img src={logo} alt="JOYO, la mascotte JoyTime — accueil" className="navbar-logo" />
            </Link>

            <Link to="/" className="logo-link navbar-center" onClick={close}>
                <img src={logoJoytime} alt="JoyTime — accueil" className="navbar-logo navbar-logo-joytime" />
            </Link>

            <button
                className={`navbar-toggle ${open ? "open" : ""}`}
                aria-label="Menu"
                aria-expanded={open}
                onClick={() => setOpen((prev) => !prev)}
            >
                <span />
                <span />
                <span />
            </button>

            <div className={`navbar-links ${open ? "open" : ""}`}>
                <Link to="/" className={isActive("/")} onClick={close}>Accueil</Link>
                <Link to="/menu" className={isActive("/menu")} onClick={close}>Menu</Link>
                <Link to="/anniversaire" className={isActive("/anniversaire")} onClick={close}>Réserver un anniversaire</Link>
                <Link to="/nous-contacter" className={isActive("/nous-contacter")} onClick={close}>Nous contacter</Link>
            </div>
        </nav>
    );
}
