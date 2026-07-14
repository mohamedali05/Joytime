import { Link, useLocation } from "react-router-dom";
import logo from "../assets/Joytime_logo.webp";
import "../styles/navbar.css";

export default function Navbar() {
    const location = useLocation();

    return (
        <nav className="navbar">
            <Link to="/" className="logo-link">
                <img src={logo} alt="Joytime Logo" className="navbar-logo" />
            </Link>
            <div>
                <Link to="/" className={location.pathname === "/" ? "active" : ""}>Accueil</Link>
                <Link to="/menu" className={location.pathname === "/menu" ? "active" : ""}>Menu</Link>
                <Link to="/anniversaire" className={location.pathname === "/anniversaire" ? "active" : ""}>Anniversaire</Link>
                <Link to="/nous-contacter" className={location.pathname === "/nous-contacter" ? "active" : ""}>Nous contacter</Link>
            </div>
        </nav>
    );
}
