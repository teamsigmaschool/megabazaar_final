import { chemikalien, ergebnisse } from '../daten/chemikalien.js';

export default function Destillieren({ input, output, setInput, setOutput }) {
  return (
    <div className="labor">
      <div className="labor_seite">
        <label>Eingabe</label>
        <select defaultValue="" onChange={(e) => setInput(e.target.value)}>
          <option value="" disabled>Bitte wählen</option>
          {chemikalien.map((stoff) => (
            <option key={stoff} value={stoff}>{stoff}</option>
          ))}
        </select>
      </div>
      <button className="destillieren" onClick={() => setOutput(ergebnisse[input])}>
        Destillieren
      </button>
      <div className="labor_seite">
        <label>Ausgabe</label>
        <div className="becher">
          {output && (
            <>
              <div className="fluessigkeit" style={{ background: output.farbe }} />
              <span>{output.name}</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
