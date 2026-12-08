import { useState } from 'react';
import Raumschiff from './raumschiff.js';

export default function Flug() {
  const [x_axis, setXAxis] = useState(0);
  const [y_axis, setYAxis] = useState(0);

  function fliegen() {
    const naechsteX = (x_axis + 1) % 4;
    setXAxis(naechsteX);
    if (naechsteX === 0) setYAxis((y_axis + 1) % 3);
  }

  return (
    <div className="flugfeld">
      <Raumschiff x_axis={x_axis} y_axis={y_axis} />
      <button className="flugknopf" onClick={fliegen}>Fliegen</button>
    </div>
  );
}
