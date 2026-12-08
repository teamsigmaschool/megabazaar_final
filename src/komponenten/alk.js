import { useState } from 'react';
import Destillieren from './destillieren.js';

export default function Alk() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState(null);

  return (
    <main className="alkaverium">
      <h2>Alkaverium</h2>
      <p>Das Labor für alles, was flüssig ist. Bitte nichts trinken.</p>
      <img className="destille" src="/images/destille.png" width="600" />
      <Destillieren
        input={input}
        output={output}
        setInput={setInput}
        setOutput={setOutput}
      />
    </main>
  );
}
