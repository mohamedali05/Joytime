import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/Navbar";
import Seo from "./components/Seo";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Anniversaire from "./pages/Anniversaire";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <Seo />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/anniversaire" element={<Anniversaire />} />
        <Route path="/nous-contacter" element={<Contact />} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  );
}

