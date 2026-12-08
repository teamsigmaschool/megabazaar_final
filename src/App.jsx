import { useState } from 'react';
import Rahmen from './komponenten/rahmen.js';

export default function App() {
  const [seite, setSeite] = useState('start');
  const [waehrung, setWaehrung] = useState('EUR');
  const [rabatt, setRabatt] = useState(70);

  return (
    <Rahmen
      seite={seite}
      setSeite={setSeite}
      waehrung={waehrung}
      rabatt={rabatt}
    />
  );
}
