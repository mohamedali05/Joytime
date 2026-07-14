import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Anniversaire from "./pages/Anniversaire";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/anniversaire" element={<Anniversaire />} />
        <Route path="/nous-contacter" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

