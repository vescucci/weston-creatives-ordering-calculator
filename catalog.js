// Edit this file to add stock, products, or options. Use unique keys.
const locations = [
  'Bavarian Blacksmith', 'Black Flag Forge', 'Dragon Forge in NC',
  'Dragon Forge in TX', 'Dragon Forge in AZ'
]

const materials = {
  //Pendants
  copper: {
    name: 'Copper Pendant Blank · Copper + .125”/3.2mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  flagP: { 
    name: 'Flag Pendant Blank · A36/1008 Mild Steel + .119”/3mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  runeP: { 
    name: 'Rune Pendant Blank · A36/1008 Mild Steel + .119”/3mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  skullP: { 
    name: 'Skull Pendant Blank · A36/1008 Mild Steel + .119”/3mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  crossP: { 
    name: 'Cross Pendant Blank · A36/1008 Mild Steel + .119”/3mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  beerP: { 
    name: 'Beerstine Pendant Blank · A36/1008 Mild Steel + .119”/3mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  dragonP: { 
    name: 'Dragon Pendant Blank · A36/1008 Mild Steel + .119”/3mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  celticCross: { //Seasonal
    name: 'Celtic Cross Blank · A36/1008 Mild Steel + .104”/2.6mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  //Hairpins
  crossHP: { 
    name: 'Cross Hairpin Blank · A36/1008 Mild Steel + .188”/4.8mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },  
  cutlassHP: { 
    name: 'Cutlass Hairpin Blank · A36/1008 Mild Steel + .188”/4.8mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },  
  cloverHP: { 
    name: 'Clover Hairpin Blank · A36/1008 Mild Steel + .188”/4.8mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },  
  dragonHP: { 
    name: 'Dragon Hairpin Blank · A36/1008 Mild Steel + .188”/4.8mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },  
  skullHP: { 
    name: 'Skull Hairpin Blank · A36/1008 Mild Steel + .188”/4.8mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },  
  swordHP: { 
    name: 'Sword Hairpin Blank · A36/1008 Mild Steel + .188”/4.8mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },  
  tailHP: { 
    name: 'Whale Tail Hairpin Blank · A36/1008 Mild Steel + .188”/4.8mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  //Stainless
  stainless14: {
    name: '304 Stainless Steel · 1/4″ Square Bar · 72″',
    barLength: 72,
    suppliers: [
      { name: 'Metals Depot', url: 'https://www.metalsdepot.com/stainless-steel-products/stainless-steel-square'},
      { name: 'Online Metals', url: 'https://www.onlinemetals.com/buy/stainless-steel/0-25-stainless-square-bar-304-304l-annealed-cold-finish/pid/427'}
    ]
  },
  stainless38: {
    name: '304 Stainless Steel · 3/8″ Square Bar · 72″',
    barLength: 72,
    suppliers: [
      { name: 'Metals Depot', url: 'https://www.metalsdepot.com/stainless-steel-products/stainless-steel-square?product=601'},
      { name: 'Online Metals', url: 'https://www.onlinemetals.com/buy/stainless-steel/0-375-stainless-square-bar-304-304l-annealed-cold-finish/pid/429'}
    ]
  },
  stainless12: {
    name: '304 Stainless Steel · 1/2″ Square Bar · 72″', 
    barLength: 72,
    suppliers: [
      { name: 'Metals Depot', url: 'https://www.metalsdepot.com/stainless-steel-products/stainless-steel-square'},
      { name: 'Online Metals', url: 'https://www.onlinemetals.com/en/buy/stainless-steel/0-5-stainless-square-bar-304-304l-annealed-cold-finish/pid/431'}
    ]
  },
  stainless3x3: {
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
    unitPriceCents: 700,
    suppliers: [
      { name: 'Metals Depot', url: 'https://www.metalsdepot.com/cold-finish-steel-products/cold-finish-steel-square?product=599'},
      { name: 'Online Metals', url: 'https://www.onlinemetals.com/en/buy/carbon-steel/0-25-carbon-steel-square-bar-1018-cold-finish/pid/7088'}
    ]
  },
  mild38: { 
    name: '1018 Mild Steel · 3/8″ Square Bar · 72″', 
    barLength: 72,
    suppliers: [
      { name: 'Metals Depot', url: 'https://www.metalsdepot.com/cold-finish-steel-products/cold-finish-steel-square?product=601'},
      { name: 'Online Metals', url: 'https://www.onlinemetals.com/buy/carbon-steel/0-375-carbon-steel-square-bar-1018-cold-finish/pid/7089'}
    ]
  },
  mild12: { 
    name: '1018 Mild Steel · 1/2″ Square Bar · 72″', 
    barLength: 72,
    suppliers: [
      { name: 'Metals Depot', url: 'https://www.metalsdepot.com/cold-finish-steel-products/cold-finish-steel-square?product=603'},
      { name: 'Online Metals', url: 'https://www.onlinemetals.com/en/buy/carbon-steel/0-25-carbon-steel-square-bar-1018-cold-finish/pid/7088'}
    ]
  },
  //Knives
  spike: { 
    name: 'Railroad Spikes · L-Shape Head · 6" Square Shank', 
    pack: 100, 
    unit: 'Bucket', plural: 'Buckets',
    suppliers: [{ name: 'Alex Holt from FLT Geosystems', tel: '(954) 763-5300', label: 'Office' }]
  },
  shoes: { 
    name: 'Horseshoes · Size 0 · Diamond Classic', 
    unit: 'Horseshoe', plural: 'Horseshoes',
    suppliers: [{ name: 'Centaur Forge', url: 'https://www.centaurforge.com/Size-0-Diamond-Classic-Plain/productinfo/DC0/' }]
  },
  //High Carbon Knives
  1075: { 
    name: '1075 High Carbon Steel · 1" x 1/4″ Rectangle Bar · 48″', 
    barLength: 48,
    suppliers: [{ name: 'New Jersey Steel Baron', url: 'https://newjerseysteelbaron.com/product/1075hr/?attribute_pa_finishing-thickness=250&attribute_pa_thickness-range=265-270&attribute_pa_width=1&attribute_pa_length=48&attribute_pa_finish=hot-rolled&attribute_pa_steel-type=oversized' }]
  },
  blacksmithblank: {
    name: 'Blacksmith Knife Blank · 1095 + .190"/6.3mm',
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  chopper: { //Seasonal
    name: 'Herb Chopper Blank · 1095 + .190"/6.3mm', 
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
    suppliers: [{ name: 'McMaster-Carr', url: 'https://www.mcmaster.com/6545K37-6545K372/' }]
  },
  sledgeHandle: { 
    name: 'Sledge Handle · AA + Handpicked + Octagon + No Lacquer', 
    unit: 'Handle',
    suppliers: [{ name: 'House Handle', url: 'https://www.househandle.com/product-page/single-jack-handle?variantId=7e4dc8ee-d357-4671-be27-1d57c2e3ac06' }]
  },
  //Boar Spear Materials
  spearhead: {
    name: 'Boar Spearhead Blank · 4130 Chromoly + .119"/3mm',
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
    suppliers: [{ name: 'Craft Cloud', url: 'https://craftcloud3d.com/'}]
  },
  rakeHandle: {
    name: 'Rake Handle with Ferrule · 66" · AA + Handpicked + No Lacquer',
    unit: 'Handle',
    suppliers: [{ name: 'House Handle', url: 'https://www.househandle.com/product-page/rake-handle-with-ferrule?variantId=1d072ae6-957f-43e4-b9c9-5a240f80a89e' }]
  },
  //Rogue's Dagger Materials
  rogueSkull: {
    name: 'Rogues Dagger Skull Blade Blank · 4130 Chromoly + .190"/4.8mm',
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/' }]
  },
  rogueRicasso: {
    name: 'Rogues Dagger Ricasso Blade Blank  · 4130 Chromoly + .190"/4.8mm',
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/' }]
  },
  rogueRing: {
    name: 'Rogues Dagger Guard Blank - Ring · A36/1008 Mild Steel + .250"/6.3mm',
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/' }]
  },
  rogueGuard: {
    name: 'Rogues Dagger Guard Blank - Standard · A36/1008 Mild Steel + .250"/6.3mm',
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/' }]
  },
  rogueHandle: {
    name: 'Rogues Dagger Handle · ASA + 100% Infill + Black + Standard Finish',
    unit: 'Print',
    suppliers: [{ name: 'Craft Cloud', url: 'https://craftcloud3d.com/'}]
  },
  roguePommel: {
    name: 'Rogues Dagger Pommel · A36/1008 Mild Steel + .50"/12.7mm',
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/' }]
  },
  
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
    name: 'Cutlass Spacer Blank · A36/1008 Mild Steel + .250"/6.3mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  cutDGuard: { 
    name: 'Cutlass D-Guard Blank · A36/1008 Mild Steel · .119”/3mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  cutPommel: { 
    name: 'Cutlass Pommel Blank · A36/1008 Mild Steel + .250"/6.3mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  //Helhound Sword Materials
  hhBlade: { 
    name: 'Helhound Sword Blank · 4130 Chromoly + .190"/4.8mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  hhGuard: { 
    name: 'Helhound Sword Guard · A36/1008 Mild Steel + .50"/12.7mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  hhHandleHalf: { 
    name: 'Helhound Sword Half-Handle · AlSi10Mg Aluminum + Sandblasted Matte + Gray', 
    unit: 'Print',
    suppliers: [{ name: 'Craft Cloud', url: 'https://craftcloud3d.com/', label: 'Account' }]
  },
  hhSpacer: { 
    name: 'Helhound Sword Spacer · A36/1008 Mild Steel + .50"/12.7mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  hhPommel: { 
    name: 'Helhound Sword Pommel · AlSi10Mg Aluminum + Sandblasted Matte + Gray', 
    unit: 'Print',
    suppliers: [{ name: 'Craft Cloud', url: 'https://craftcloud3d.com/', label: 'Account' }]
  },
  //Ornaments
  jBell: { 
    name: 'Jingle Bell Blank · A36/1008 Mild Steel + .06"/1.5mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  angel: { 
    name: 'Angel Ornament Blank · A36/1008 Mild Steel + .06"/1.5mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  sBell: { 
    name: 'Silver Bell Ornament Blank · A36/1008 Mild Steel + .06"/1.5mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  tree: { 
    name: 'Christmas Tree Ornament Blank · A36/1008 Mild Steel + .06"/1.5mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  gingerbread: { 
    name: 'Gingerbread Man Ornament Blank · A36/1008 Mild Steel + .06"/1.5mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  deer: { 
    name: 'Reindeer Ornament Blank · A36/1008 Mild Steel + .06"/1.5mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  snowflake: { 
    name: 'Snowflake Ornament Blank · A36/1008 Mild Steel + .06"/1.5mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  snowman: { 
    name: 'Snowman Ornament Blank · A36/1008 Mild Steel + .06"/1.5mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
  wreath: { 
    name: 'Wreath Ornament Blank · A36/1008 Mild Steel + .06"/1.5mm', 
    unit: 'Blank',
    suppliers: [{ name: 'Send Cut Send', url: 'https://app.sendcutsend.com/', label: 'Account' }]
  },
}

const products = {
  //Pendants & Small Items
  pendant: { name: 'Pendant', options: 
    [{ label: 'Design', choices: [
      { label: 'Piece of Eight', parts: [{ material: 'copper' }] },
      { label: 'Flag', parts: [{ material: 'flagP' }] },
      { label: 'Rune', parts: [{ material: 'runeP' }] },
      { label: 'Skull', parts: [{ material: 'skullP' }] },
      { label: 'Cross', parts: [{ material: 'crossP' }] },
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
  cane: { name: 'Candy Cane', parts: [{ material: 'mild14', cut: 7 }] },
  //Medium Items
  cheese: { name: 'Cheese Knife', parts: [{ material: 'stainless38', cut: 5 }] },
  marlin: { name: 'Marlinspike', parts: [{ material: 'stainless38', cut: 5 }] },
  oyster: { name: 'Oyster Shucker', parts: [{ material: 'stainless12', cut: 5 }] },
  wand: { name: 'Magic Wand', parts: [{ material: 'mild38', cut: 9 }] },
  //Knives
  horseshoe: { name: 'Horseshoe Knife', parts: [{ material: 'shoes', count: 0.5 }] },
  knife: { name: 'Railspike Knife', parts: [{ material: 'spike' }] },
  dagger: { name: 'Railspike Dagger', parts: [{ material: 'spike' }] },
  adventure: { name: 'Adventure Knife', parts: [{ material: '1075', cut: 6 }] },
  blacksmith: { name: 'Blacksmith Knife', parts: [{ material: 'blacksmithblank' }] },
  //Large Items
  hammer: { name: 'War Hammer', parts: [{ material: 'atlantic33', cut: 4 }, { material: 'sledgeHandle' }] },
  axe: { name: 'Axe', options:
    [{ label: 'Style', choices: [
      { label: 'Hatchet', parts: [{material: '1045', cut: 4 }, {material: 'sledgeHandle' }] },
      { label: 'Boarding', parts: [{material: 'atlantic33', cut: 4 }, {material: 'sledgeHandle' }] }
    ]
    }]
  },
  rogue: { name: 'Rogues Dagger', options:
    [{label: 'Style', choices: [
      { label: 'Ricasso', parts: [{ material: 'rogueRicasso' }, {material: 'rogueRing'}, {material: 'rogueHandle'}, {material: 'roguePommel'}] },
      { label: 'Skull',  parts: [{ material: 'rogueSkull' }, {material: 'rogueRing'}, {material: 'rogueHandle'}, {material: 'roguePommel'}] }
    ]  
    }]
  },
  dussack: { name: 'Dussack', parts: [{ material: 'dussack' }] },
  cutlass: { name: 'Cutlass', 
      parts: [{ material: 'cutBlade' }, {material: 'cutSpacer'}, {material: 'cutDGuard'}, {material: 'cutPommel'}] },
  spear: { name: 'Boar Spear', options:
    [{label: 'Style', choices: [
      { label: 'Standard', parts: [{ material: 'spearhead' }, {material: 'rakeHandle'}, {material: 'spearSocket'}] },
      { label: 'Dragon',  parts: [{ material: 'spearhead' }, {material: 'rakeHandle'}, {material: 'spearDragon'}] }
    ]  
    }]
  },
  hhsword: { name: 'Helhound Sword', 
      parts: [{ material: 'hhBlade' }, {material: 'hhGuard'}, {material: 'hhHandleHalf', count: 2}, {material: 'hhSpacer'}, {material: 'hhPommel'}] },
  
  //Seasonal Items
  //Lunar New Year
  chopstix: { name: 'Chopsticks & Soy Sauce Dish', parts: [{ material: 'stainless14', cut: 6, count: 2}, {material: 'stainless3x3', cut: 3 }] },
  //Spring
  familyCros: { name: 'Family Cross', parts: [{ material: 'mild12', cut: 8 }] },
  celticCross: { name: 'Celtic Cross', parts: [{ material: 'celticCross' }] },
  //Summer
  firePoker: { name: 'Fire Poker', parts: [{ material: 'mild12', cut: 36 }] },
  mellowRoaster: { name: 'Marshmallow Roaster', parts: [{ material: 'mild38', cut: 36 }] },
  //Autumn
  harvest: { name: 'Harvest Knife', parts: [{ material: 'spike' }] },
  chopper: { name: 'Herb Chopper', parts: [{ material: 'chopper' }] },
  //Christmas
  ornament: { name: 'Ornament', options:
    [{label: 'Design', choices: [
      {label: 'Angel', parts: [{ material: 'angel' }] },
      {label: 'Silver Bell', parts: [{ material: 'sBell' }] },
      {label: 'Christmas Tree', parts: [{ material: 'tree' }] },
      {label: 'Gingerbread Man', parts: [{ material: 'gingerbread' }] },
      {label: 'Reindeer', parts: [{ material: 'deer' }] },
      {label: 'Snowflake', parts: [{ material: 'snowflake' }] },
      {label: 'Snowman', parts: [{ material: 'snowman' }] },
      {label: 'Wreath', parts: [{ material: 'wreath' }] },
    ]
    }]
  },
  jingle: { name: 'Jingle Bell', parts: [{ material: 'jBell' }] },
}
