import menuPdf from "../assets/Menu.pdf";

export default function Menu() {
    return (
        <div className="container menu-page">
            <h1>Menu</h1>
            <iframe src={menuPdf} className="pdf"></iframe>
        </div>
    );
}