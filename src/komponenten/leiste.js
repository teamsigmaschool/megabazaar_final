export default function Leiste({ seite, setSeite }) {
  return (
    <nav className="leiste">
      <button className="navlink" onClick={() => setSeite('start')}>Startseite</button>
      <button className="navlink" onClick={() => setSeite('alk')}>Alkaverium</button>
      <button className="navlink" onClick={() => setSeite('roller')}>elschooter</button>
      <button className="navlink tot">Kabel</button>
      <button className="navlink tot">Batterien</button>
      <button className="navlink tot">Lampen</button>
      <button className="navlink tot">Werkzeug</button>
      <button className="navlink tot">Garten</button>
      <button className="navlink tot">Auto</button>
      <button className="navlink tot">Fahrrad</button>
      <button className="navlink tot">Küche</button>
      <button className="navlink tot">Radio</button>
      <button className="navlink tot">Spiele</button>
      <button className="navlink tot">Restposten</button>
      <button className="navlink tot">Kontakt?</button>
    </nav>
  );
}
