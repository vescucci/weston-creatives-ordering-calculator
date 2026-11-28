// Edit this file to add stock, products, or options. Use unique keys.
const locations = [
  'Bavarian Blacksmith', 'Black Flag Forge', 'Dragon Forge in NC',
  'Dragon Forge in TX', 'Dragon Forge in AZ'
]

const materials = {
  //Pendants
  copper: {
    name: 'Copper Pendant Blank', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  flagP: { 
    name: 'Flag Pendant Blank', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  runeP: { 
    name: 'Rune Pendant Blank', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  skullP: { 
    name: 'Skull Pendant Blank', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  beerP: { 
    name: 'Beerstine Pendant Blank', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  dragonP: { 
    name: 'Dragon Pendant Blank', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  //Hairpins
  crossHP: { 
    name: 'Cross Hairpin Blank', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },  
  cutlassHP: { 
    name: 'Cutlass Hairpin Blank', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },  
  cloverHP: { 
    name: 'Clover Hairpin Blank', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },  
  dragonHP: { 
    name: 'Dragon Hairpin Blank', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },  
  skullHP: { 
    name: 'Skull Hairpin Blank', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },  
  swordHP: { 
    name: 'Sword Hairpin Blank', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },  
  tailHP: { 
    name: 'Whale Tail Hairpin Blank', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  //Stainless
  stainless14: {
    name: '304 Stainless Steel · 1/4″ Square Bar · 72″',
    barLength: 72,
    suppliers: [
      { name: 'Metals Depot', url: 'https://www.metalsdepot.com/stainless-steel-products/stainless-steel-square'},
      { name: 'Online Metals', url: 'https://www.onlinemetals.com/en/buy/carbon-steel/0-25-carbon-steel-square-bar-1018-cold-finish/pid/7088'}
    ]
  },
  stainless38: {
    name: '304 Stainless Steel · 3/8″ Square Bar · 72″',
    barLength: 72,
    suppliers: [
      { name: 'Metals Depot', url: 'https://www.metalsdepot.com/stainless-steel-products/stainless-steel-square'},
      { name: 'Online Metals', url: 'https://www.onlinemetals.com/en/buy/carbon-steel/0-25-carbon-steel-square-bar-1018-cold-finish/pid/7088'}
    ]
  },
  stainless12: {
    name: '304 Stainless Steel · 1/2″ Square Bar · 72″', 
    barLength: 72,
    suppliers: [
      { name: 'Metals Depot', url: 'https://www.metalsdepot.com/stainless-steel-products/stainless-steel-square'},
      { name: 'Online Metals', url: 'https://www.onlinemetals.com/en/buy/carbon-steel/0-25-carbon-steel-square-bar-1018-cold-finish/pid/7088'}
    ]
  },
  stainlesss3x3: {
    name: '304 Stainless Steel · 3″ x 1/8" Rectangle Bar · 72″', 
    barLength: 72,
    suppliers: [
      { name: 'Metals Depot', url: 'https://www.metalsdepot.com/stainless-steel-products/stainless-steel-flat'},
      { name: 'Online Metals', url: 'https://www.onlinemetals.com/en/buy/stainless-steel/0-125-x-3-stainless-rectangle-bar-304-304l/pid/4393'}
    ]
  },
  //Mild
  mild14: { 
    name: '1018 Mild Steel · 1/4″ Square Bar · 72″', 
    barLength: 72,
    suppliers: [
      { name: 'Metals Depot', url: 'https://www.metalsdepot.com/cold-finish-steel-products/cold-finish-steel-square?product=599'},
      { name: 'Online Metals', url: 'https://www.onlinemetals.com/en/buy/carbon-steel/0-25-carbon-steel-square-bar-1018-cold-finish/pid/7088'}
    ]
  },
  mild38: { 
    name: '1018 Mild Steel · 3/8″ Square Bar · 72″', 
    barLength: 72,
    suppliers: [{ name: 'Metals Depot/Online Metals', url: 'https://www.metalsdepot.com/stainless-steel-products/stainless-steel-square' }]
  },
  //Knives
  spike: { name: 'Railroad Spikes', pack: 100, unit: 'Bucket', plural: 'Buckets' 
  },
  shoes: { name: 'Horseshoes · Size 0 · Diamond Classic', unit: 'Horseshoe', plural: 'Horseshoes' 
  },
  //High Carbon Knives
  1075: { 
    name: '1075 High Carbon Steel · 1" x 1/4″ Rectangle Bar · 48″', 
    barLength: 48,
    suppliers: [{ name: 'Metals Depot/Online Metals', url: 'https://www.metalsdepot.com/stainless-steel-products/stainless-steel-square' }]
  },
  blacksmithblank: {
    name: 'Blacksmith Knife Blank', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  //Hammer/Axe Materials
  atlantic33: {
    name: 'A33 Steel · 1 1/4″ Hex Bar · 12″',
    barLength: 12,
    suppliers: [{ name: 'Coal Iron Works', url: 'https://coaliron.com/collections/stocking-stuffers/products/copy-of-1045-square-hammer-stock' }]
  }, 
  1045: { 
    name: '1045 Medium Carbon Steel · 1 1/4" Square Bar · 72″', 
    barLength: 72,
    suppliers: [{ name: 'Metals Depot/Online Metals', url: 'https://www.metalsdepot.com/stainless-steel-products/stainless-steel-square' }]
  },
  sledgeHandle: { 
    name: 'Sledge Handle · AA + Handpicked + Octagon + No Lacquer', 
    unit: 'Handle',
    suppliers: [{ name: 'House Handle', url: 'https://www.househandle.com/product-page/single-jack-handle?variantId=7e4dc8ee-d357-4671-be27-1d57c2e3ac06' }]
  },
  //Boar Spear Materials
  spearhead: {
    name: 'Boar Spearhead Blank · 4130 Chromoly · .119"/3mm',
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  spearSocket: {
    name: 'Boar Spear Socket - Standard · AlSi10Mg Aluminum + Sandblasted Matte + Gray',
    unit: 'Print',
    suppliers: [{ name: 'Craft Cloud', url: 'https://craftcloud3d.com/', label: 'Account' }]
  },
  spearDragon: {
    name: 'Boar Spear Socket - Dragon · AlSi10Mg Aluminum + Sandblasted Matte + Gray',
    unit: 'Print',
    suppliers: [{ name: 'Craft Cloud', url: 'https://craftcloud3d.com/', label: 'Account' }]
  },
  rakeHandle: {
    name: 'Rake Handle with Ferrule · 66" · AA + Handpicked + No Lacquer',',
    unit: 'Handle',
    suppliers: [{ name: 'House Handle', url: 'https://www.househandle.com/product-page/rake-handle-with-ferrule?variantId=1d072ae6-957f-43e4-b9c9-5a240f80a89e' }]
  },
  //Rogue's Dagger Materials
  //Dussack Materials
  dussack: {
    name: 'Dussack Sword Blank · 4130 Chromoly + .190"/4.8mm',
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  //Cutlass Materials
  cutBlade: { 
    name: 'Cutlass Blade Blank · 4130 Chromoly + .190"/4.8mm',
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  cutSpacer: { 
    name: 'Cutlass Spacer Blank · A36/1008 Mild Steel + .250"/6.35mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  cutDGuard: { 
    name: 'Cutlass D-Guard Blank · A36/1008 Mild Steel · .119”/3mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  cutPommel: { 
    name: 'Cutlass Pommel Blank · A36/1008 Mild Steel + .250"/6.35mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  //Helhound Sword Materials
  hhBlank: { 
    name: 'Helhound Sword Blank', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  hhGuard: { 
    name: 'Helhound Sword Guard · A36/1008 Mild Steel + .50"/12.7mm'', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  hhHandleHalf: { 
    name: 'Helhound Sword Half-Handle · AlSi10Mg Aluminum + Sandblasted Matte + Gray', 
    unit: 'Print',
    suppliers: [{ name: 'Craft Cloud', url: 'https://craftcloud3d.com/', label: 'Account' }]
  },
  hhSpacer: { 
    name: 'Helhound Sword Spacer · A36/1008 Mild Steel + .50"/12.7mm'', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  hhPommel: { 
    name: 'Helhound Sword Pommel · AlSi10Mg Aluminum + Sandblasted Matte + Gray', 
    unit: 'Print',
    suppliers: [{ name: 'Craft Cloud', url: 'https://craftcloud3d.com/', label: 'Account' }]
  }
}

const products = {
  pendant: { name: 'Pendant', options: 
    [{ label: 'Design', choices: [
      { label: 'Piece of Eight', parts: [{ material: 'copper' }] },
      { label: 'Flag', parts: [{ material: 'flagP' }] },
      { label: 'Rune', parts: [{ material: 'runeP' }] },
      { label: 'Skull', parts: [{ material: 'skullP' }] },
      { label: 'Beerstine', parts: [{ material: 'beerP' }] },
      { label: 'Dragon', parts: [{ material: 'dragonP' }] },
    ]
    }]
  },
  hairpin: { name: 'Hairpin', options: 
    [{ label: 'Design', choices: [
      { label: 'Standard', parts: [{ material: 'mild14', cut: 7}] },
      { label: 'Cross', parts: [{ material: 'crossHP' }] },
      { label: 'Cutlass', parts: [{ material: 'cutlassHP' }] },
      { label: 'Clover', parts: [{ material: 'cloverHP' }] },
      { label: 'Dragon', parts: [{ material: 'dragonHP' }] },
      { label: 'Skull', parts: [{ material: 'skullHP' }] },
      { label: 'Sword', parts: [{ material: 'swordHP' }] },
      { label: 'Whale Tail', parts: [{ material: 'tailHP' }] },
    ]
    }] 
  },
  coin: { name: 'Piece of Eight', parts: [{ material: 'copper' }] },
  cane: { name: 'Candy Cane', parts: [{ material: 'mild14', cut: 7 }] },
  cheese: { name: 'Cheese Knife', parts: [{ material: 'stainless38', cut: 5 }] },
  marlin: { name: 'Marlinspike', parts: [{ material: 'stainless38', cut: 5 }] },
  oyster: { name: 'Oyster Shucker', parts: [{ material: 'stainless12', cut: 5 }] },
  wand: { name: 'Magic Wand', parts: [{ material: 'mild38', cut: 9 }] },
  horseshoe: { name: 'Horseshoe Knife', parts: [{ material: 'shoes', count: 0.5 }] },
  knife: { name: 'Railspike Knife', parts: [{ material: 'spike', count: 1 }] },
  dagger: { name: 'Railspike Dagger', parts: [{ material: 'spike', count: 1 }] },
  adventure: { name: 'Adventure Knife', parts: [{ material: '1075', cut: 6 }] },
  blacksmith: { name: 'Blacksmith Knife', parts: [{ material: 'blacksmithblank' }] },
  hammer: { name: 'War Hammer', parts: [{ material: 'atlantic33', cut: 4 }, { material: 'sledgeHandle' }] },
  axe: { name: 'Axe', options:
    [{ label: 'Style', choices: [
      { label: 'Hatchet', parts: [{material: '1045', cut: 4 }, {material: 'sledgeHandle' }] },
      { label: 'Boarding', parts: [{material: 'atlantic33', cut: 4 }, {material: 'sledgeHandle' }] }
    ]
    }]
  },
  rogue: { name: 'Rogues Dagger', parts: [{ material: 'spike'}] },
  dussack: { name: 'Dussack', parts: [{ material: 'dussack' }] },
  cutlass: { name: 'Cutlass', 
      parts: [{ material: 'cutBlade' }, {material: 'cutSpacer'}, {material: 'cutDGuard'}, {material: 'cutPommel'}] },
  spear: { name: 'Boar Spear', options:
    [{label: 'Style', choices: [
      { label: 'Standard', parts: [{ material: 'spearhead' }, {material: 'rakeHandle'}, {material: 'spearSocket'}] },
      { label: 'Dragon',  parts: [{ material: 'spearhead' }, {material: 'rakeHandle'}, {material: 'spearDragon'}] },
    ]  
    }]
  },
  hhsword: { name: 'Helhound Sword', 
      parts: [{ material: 'hhBlade' }, {material: 'hhGuard'}, {material: 'hhHandleHalf'}, {material: 'hhSpacer'}, {material: 'hhPommel'}] },
  //Seasonal Items
  chopstix: { name: 'Chopsticks & Soy Sauce Dish', parts: [{ material: 'stainless14', cut: 6 }, {material: 'stainless3x3', cut: 3 }] },
  harvest: { name: 'Harvest Knife', parts: [{ material: 'spike', count: 1 }] },
}
