// alt: <font color='red'>
export default function Nuernberg({ waehrung, rabatt, extra }) {
  return (
        <div className="kachel k4" style={{ background: '#ffd0d0' }}>
          <div className="band">NEU</div>
          <div>Helm Größe Kind</div>
          <div className="preis">56,07 {waehrung} <s>186,90</s></div>
          <div className="klein">Rabatt: {rabatt}%</div>
        </div>
  );
}
