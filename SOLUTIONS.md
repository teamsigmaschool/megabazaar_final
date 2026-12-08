# MegaBazaar solutions (instructors only)

Each bug is a one file change. The starter code is in `megabazaar_starter` and the fixed code is in this folder.

## Bug 1: broken tank image

- File: `src/komponenten/kiel.js`
- Cause: the code asks for `/images/tank.jpg`, but the file in `public/images` is `tank.png`.
- Fix: change `src="/images/tank.jpg"` to `src="/images/tank.png"`.
- Find it: Inspect the broken image, copy the `src`, then Ctrl+Shift+F in VS Code. There is 1 match. Searching the file list for `tank.jpg` finds nothing. The images folder has `tank.png`.

## Bug 2: Destillieren shows nothing

- File: `src/komponenten/destillieren.js` (the page is `alk.js`, the data is `src/daten/chemikalien.js`)
- Cause: the dropdown stores the whole `chemikalien` array instead of the chosen value. In React DevTools the `input` prop is `["Borsäure", "Stickstoffoxid", ...]`. The lookup `ergebnisse[input]` then finds nothing.
- Fix: change `onChange={(e) => setInput(chemikalien)}` to `onChange={(e) => setInput(e.target.value)}`.

## Bug 3: scooter does not turn on

- Files: `src/komponenten/Engine.jsx` and `src/komponenten/SparkPlug.jsx`
- Cause: the props are named differently. `Engine.jsx` passes `motor_an`, but `SparkPlug.jsx` reads `energiestatus`.
- Fix in `SparkPlug.jsx`: change `{ energiestatus }` to `{ motor_an }` and `energiestatus === 'on'` to `motor_an === 'on'` (2 lines).
- Chain: `Roller.jsx` (state `powerStatus`) > `Bodiss.jsx` > `Engine.jsx` > `SparkPlug.jsx`.
