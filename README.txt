ORDERING CALCULATOR

Unzip everything into one folder and open index.html in Firefox or Chrome.
Edit catalog.js in a plain-text editor. Save and refresh the browser.

ADD A PRODUCT

1. In materials, give every distinct purchase item a unique key. Include
   dimensions and purchased length in the printed name. Use barLength for
   bars (inches), unit for loose items, and pack for items sold in packs.
   Add suppliers as an array of { name, url } entries if applicable.

   Example entry:
   hookStock: { name: '1018 · ¼″ square · 72″', barLength: 72 },

2. In products, add a unique key and use the material key for each part.

   hook: {
     name: 'Coat Hook',
     parts: [
       { material: 'hookStock', cut: 6 },
       { material: 'mountingScrew', count: 2 }
     ]
   },

   Add mountingScrew to materials first. count defaults to one per product.
   cut is inches per piece and is required for bar stock.

3. For a product with options, keep shared parts in parts and use options
   for selectable parts. Each options entry creates its own dropdown.

   coatRack: {
     name: 'Coat Rack',
     parts: [{ material: 'mountingScrew', count: 2 }],
     options: [
       { label: 'Finish', choices: [
         { label: 'Natural', parts: [{ material: 'naturalBoard' }] },
         { label: 'Dark', parts: [{ material: 'darkBoard' }] }
       ] },
       { label: 'Mount', choices: [
         { label: 'Standard', parts: [{ material: 'standardBracket' }] },
         { label: 'Wide', parts: [{ material: 'wideBracket' }] }
       ] }
     ]
   },

   Define each referenced material first. Add a third entry to choices for
   a dropdown with three choices. A choice can add multiple parts.

4. Add or rename shop locations in locations. The Name field prints as
   Manager on the order. Open Print / Save as PDF from the generated list.

HOW TOTALS WORK

Bars round up by product and configuration using whole pieces per bar.
The purchase list adds those bar counts for identical material keys.
Cutting loss and on-hand stock are excluded. Pack counts round up after
combining the pieces for the same material key. Repeated selections with
identical options merge into the same calculator row.

The ZIP is a local copy. Upload the four web files to your static web host
to publish your edits. index.html defines the layout, style.css controls
screen and print styling, and app.js contains the calculation and UI logic.
