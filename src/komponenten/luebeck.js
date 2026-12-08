// alt: <font color='red'>
export default function Luebeck({ waehrung, rabatt, extra }) {
  return (
        <div className="kachel k4" style={{ background: '#ffffff' }}>
          <div className="band">NEU</div>
          <div>Kopfhörer einseitig</div>
          <div className="preis">18,57 {waehrung} <s>61,90</s></div>
          <div className="klein">Rabatt: {rabatt}%</div>
        </div>
  );
}
