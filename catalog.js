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
  stainless38: {
    name: '304 Stainless Steel · 3/8″ Square Bar · 72″',
    barLength: 72,
    suppliers: [{ name: 'Metals Depot/Online Metals', url: 'https://www.metalsdepot.com/stainless-steel-products/stainless-steel-square' }]
  },
  stainless12: {
    name: '304 Stainless Steel · 1/2″ Square Bar · 72″', 
    barLength: 72,
    suppliers: [{ name: 'Metals Depot/Online Metals', url: 'https://www.metalsdepot.com/stainless-steel-products/stainless-steel-square' }]
  },
  //Mild
  mild14: { 
    name: '1018 Mild Steel · 1/4″ Square Bar · 72″', 
    barLength: 72,
    suppliers: [{ name: 'Metals Depot/Online Metals', url: 'https://www.metalsdepot.com/stainless-steel-products/stainless-steel-square' }].
    suppliers: [
      { name: 'Metals Depot', url: 'https://www.metalsdepot.com/stainless-steel-products/stainless-steel-square'},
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
  BSKblank: {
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
  sledgeHandle: { name: 'Sledge Handle · AA + Handpicked + Octagon + No Lacquer', unit: 'Handle' }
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
  blacksmith: { name: 'Blacksmith Knife', parts: [{ material: 'BSKblank' }] },
  hammer: { name: 'War Hammer', parts: [{ material: 'atlantic33', cut: 4 }, { material: 'sledgeHandle' }] },
  axe: { name: 'Axe', options:
    [{ label: 'Style', choices: [
      { label: 'Hatchet', parts: [{material: '1045', cut: 4 }, {material: 'sledgeHandle' }] },
      { label: 'Boarding', parts: [{material: 'atlantic33', cut: 4 }, {material: 'sledgeHandle' }] }
    ]
    }]
  },
  rogue: { name: 'Railspike Knife', parts: [{ material: 'spike'}] },
  dussack: { name: 'Railspike Knife', parts: [{ material: 'spike' }] },
  cutlass: { name: 'Railspike Knife', parts: [{ material: 'spike' }] },
  spear: { name: 'Railspike Knife', parts: [{ material: 'spike' }] },
  hhsword: { name: 'Railspike Knife', parts: [{ material: 'spike' }] },
  
  harvest: { name: 'Harvest Knife', parts: [{ material: 'spike', count: 1 }] },
}
