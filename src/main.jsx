import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
// Polices hébergées avec le site (pas d'appel à Google Fonts qui bloquait
// l'affichage). Seuls les fichiers des caractères utilisés sont téléchargés.
import "@fontsource/fredoka/400.css";
import "@fontsource/fredoka/500.css";
import "@fontsource/fredoka/600.css";
import "@fontsource/fredoka/700.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
