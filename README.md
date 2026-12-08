# MegaBazaar

Welcome to MegaBazaar, a very busy online shop built with React and Vite. It sells everything and the whole website is in German. You do not need to read German to fix it. Use your debugging tools.

Some parts of the app are not working correctly.

Use the checklists to keep track of where you are. You have 30 minutes to complete all sections. If you get stuck, you can move on. You may solve in any order.

Go over the 3 bugs to help finish it up!

## Setup

- [ ] Open the project folder in VS Code
- [ ] Run `npm i`
- [ ] Run `npm run dev`
- [ ] Open http://localhost:5000 and check that the website loads

## Bug Reports

### Bug 1

**Description**

The image at the bottom left of the website does not load. Chrome shows its broken image icon instead.

**Steps to reproduce**

1. Open the website at http://localhost:5000.
2. Look at the image at the bottom left of the page.

**Expected result**

The image shows a tank.

**Actual result**

The image does not show. Chrome shows a broken image icon instead.

**Hint**

Right click the broken image and choose Inspect.

### Bug 2

**Description**

The distillery does not produce anything. After choosing a chemical and clicking Destillieren, nothing appears in the output box.

**Steps to reproduce**

1. Click "Alkaverium" in the nav bar.
2. See the page has a chemical distillery with input and output boxes on each side. The page is in German.
3. Choose "Borsäure" (boric acid) from the "Eingabe" (input) dropdown. There are 9 other options.
4. Click "Destillieren" (distill).

**Expected result**

"Flüssige Borsäure" (boric liquid) shows in the output box on the right side.

**Actual result**

No response. The output box stays empty.

**Hint**

Open the Components tab in React DevTools and look at the props of the distilling component.

### Bug 3

**Description**

The scooter does not turn on when the handlebars are clicked, so its light never shows.

**Steps to reproduce**

1. Be at the homepage.
2. Click "elschooter" in the left nav.
3. See the scooter with its parts.
4. Click on the handlebars ("Lenker").

**Expected result**

The scooter turns on and the light starts showing.

**Actual result**

The scooter does not turn on. The light stays off.

**Hint**

Use the Components tab in React DevTools. Follow the props from the biggest component down to the smallest one.
