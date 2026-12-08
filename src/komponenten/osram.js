export default function Osram({ waehrung, rabatt }) {
  return (
    <div className="kachel bildkachel" style={{ background: '#222' }}>
      <img className="bild" src="/images/lichter.png" width="150" />
      <div className="klein" style={{ color: 'white' }}>Beleuchtung -{rabatt}% ({waehrung})</div>
    </div>
  );
}
