// Edit this file to add stock, products, or options. Use unique keys.
const locations = [
  'Bavarian Blacksmith', 'Black Flag Forge', 'Dragon Forge in NC',
  'Dragon Forge in TX', 'Dragon Forge in AZ'
]

const materials = {
  stainless38: {
    name: '304 stainless · ⅜″ square bar · 72″',
    barLength: 72,
    suppliers: [{ name: 'Metals Depot', url: 'https://www.metalsdepot.com/stainless-steel-products/stainless-steel-square' }]
  },
  stainless12: {
    name: '304 stainless · ½″ square bar · 72″',
    barLength: 72,
    suppliers: [{ name: 'Metals Depot', url: 'https://www.metalsdepot.com/stainless-steel-products/stainless-steel-square' }]
  },
  mild38: { name: '1018 mild steel · ⅜″ square bar · 72″', barLength: 72 },
  copper: {
    name: 'Piece of Eight · copper pendant blank',
    unit: 'blank',
    suppliers: [{ name: 'SendCutSend', url: 'https://app.sendcutsend.com/customer', label: 'Account' }]
  },
  flag: { name: 'Flag pendant blank', unit: 'blank' },
  shoes: { name: 'Horseshoes', pack: 20, unit: 'box', plural: 'boxes' },
  hammerSteel: {
    name: 'A33 air-hardening steel · 1¼″ hex · 12″',
    barLength: 12,
    suppliers: [{ name: 'Coal Iron Works', url: 'https://coaliron.com/collections/stocking-stuffers/products/copy-of-1045-square-hammer-stock' }]
  },
  hammerHandle: { name: 'Sledge handle · octagonal, unlacquered', unit: 'handle' }
}

const products = {
  cheese: { name: 'Cheese Knife', parts: [{ material: 'stainless38', cut: 5 }] },
  marlin: { name: 'Marlinspike', parts: [{ material: 'stainless38', cut: 5 }] },
  oyster: { name: 'Oyster Shucker', parts: [{ material: 'stainless12', cut: 6 }] },
  coin: { name: 'Piece of Eight', parts: [{ material: 'copper' }] },
  flagPendant: { name: 'Flag Pendant', parts: [{ material: 'flag' }] },
  wand: { name: 'Decorative Wand', parts: [{ material: 'mild38', cut: 9 }] },
  horseshoe: { name: 'Horseshoe Project', parts: [{ material: 'shoes' }] },
  hammer: {
    name: 'Shop Hammer',
    parts: [{ material: 'hammerSteel', cut: 4 }, { material: 'hammerHandle' }]
  },
  pendant: {
    name: 'Pendant',
    options: [
      { label: 'Design', choices: [
        { label: 'Flag', parts: [{ material: 'flag' }] },
        { label: 'Piece of Eight', parts: [{ material: 'copper' }] }
      ] }
    ]
  }
}
