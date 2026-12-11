'use strict'

// Round bars per configured product, then combine matching purchase lines.
function requirements(product, choices, quantity) {
  const parts = [...(product.parts ?? []), ...choices.flatMap(choice => choice.parts)]
  return parts.map(part => {
    const material = materials[part.material]
    const pieces = quantity * (part.count ?? 1)
    const perBar = material.barLength ? Math.floor(material.barLength / part.cut) : 0
    if (material.barLength && !(perBar >= 1 && Number.isFinite(perBar))) {
      throw new Error('Invalid cut length for ' + material.name)
    }
    const count = perBar ? Math.ceil(pieces / perBar) : pieces
    return { id: part.material, count, pieces, cut: part.cut }
  })
}

function purchaseList(rows) {
  const totals = new Map()
  for (const row of rows) {
    for (const need of requirements(row.product, row.choices, row.quantity)) {
      totals.set(need.id, (totals.get(need.id) ?? 0) + need.count)
    }
  }
  return [...totals].map(([id, count]) => {
    const material = materials[id]
    return { id, material, count: Math.ceil(count / (material.pack ?? 1)) }
  })
}

function amount(material, count) {
  const unit = material.barLength ? 'Bar' : material.unit ?? 'piece'
  return count.toLocaleString('en-US') + ' ' + (count === 1 ? unit : material.plural ?? unit + 's')
}

const get = id => document.getElementById(id)
const rows = []
const productField = get('product')
const options = get('options')
const quantityField = get('quantity')

for (const [id, product] of Object.entries(products)) productField.add(new Option(product.name, id))
for (const location of locations) get('location').add(new Option(location, location))

productField.addEventListener('change', () => {
  options.replaceChildren()
  quantityField.setCustomValidity('')
  for (const group of products[productField.value]?.options ?? []) {
    const label = document.createElement('label')
    label.textContent = group.label
    const select = document.createElement('select')
    select.required = true
    select.add(new Option('Select ' + group.label.toLowerCase(), ''))
    group.choices.forEach((choice, index) => select.add(new Option(choice.label, index)))
    label.append(select)
    options.append(label)
  }
})
quantityField.addEventListener('input', () => quantityField.setCustomValidity(''))

function addLines(cell, values) {
  for (const value of values) {
    const line = document.createElement('div')
    line.textContent = value
    cell.append(line)
  }
}

function renderItems() {
  const table = get('items')
  table.replaceChildren()
  get('submit-button').disabled = rows.length === 0
  if (!rows.length) {
    const cell = table.insertRow().insertCell()
    cell.colSpan = 7
    cell.textContent = 'Add an item to start the order.'
  }
  rows.forEach((row, index) => {
    const tr = table.insertRow()
    const needs = requirements(row.product, row.choices, row.quantity)
    tr.insertCell().textContent = index + 1
    const description = [row.product.name, ...row.choices.map(choice => choice.label)].join(' · ')
    tr.insertCell().textContent = description
    const quantity = document.createElement('input')
    Object.assign(quantity, { type: 'number', min: 1, max: 99999, step: 1, value: row.quantity, required: true })
    quantity.setAttribute('aria-label', description + ' quantity')
    tr.insertCell().append(quantity)
    const calculation = tr.insertCell()
    const raw = tr.insertCell()
    const total = tr.insertCell()
    function updateTotals(current) {
      calculation.replaceChildren()
      total.replaceChildren()
    
      addLines(calculation, current.map(need => need.cut ? need.pieces + ' × ' + need.cut + '″' : String(need.pieces)))
    
      addLines(total, current.map(need => {
        const material = materials[need.id]
        const orderCount = Math.ceil(need.count / (material.pack ?? 1))
        return amount(material, orderCount)
      }))
    }
    quantity.addEventListener('change', () => {
      if (!quantity.checkValidity()) {
        quantity.value = row.quantity
        return
      }
      row.quantity = quantity.valueAsNumber
      updateTotals(requirements(row.product, row.choices, row.quantity))
    })
    addLines(raw, needs.map(need => materials[need.id].name))
    updateTotals(needs)
    const remove = document.createElement('button')
    remove.type = 'button'
    remove.textContent = 'Remove'
    remove.setAttribute('aria-label', 'Remove ' + description)
    remove.addEventListener('click', () => {
      rows.splice(index, 1)
      renderItems()
      productField.focus()
    })
    tr.insertCell().append(remove)
  })
}

get('add').addEventListener('submit', event => {
  event.preventDefault()
  const product = products[productField.value]
  const choices = [...options.querySelectorAll('select')].map((select, index) => product.options[index].choices[select.value])
  const existing = rows.find(row => row.product === product && row.choices.every((choice, index) => choice === choices[index]))
  const quantity = quantityField.valueAsNumber + (existing?.quantity ?? 0)
  if (quantity > 99999) {
    quantityField.setCustomValidity('Enter a total of 99,999 or fewer for this item.')
    quantityField.reportValidity()
    return
  }
  if (existing) existing.quantity = quantity
  else rows.push({ product, choices, quantity })
  quantityField.value = ''
  renderItems()
  productField.focus()
})

get('submit').addEventListener('submit', event => {
  event.preventDefault()
  if (!rows.length) return
  if (!get('manager').value.trim()) {
    get('manager').focus()
    return
  }
  get('order-manager').textContent = get('manager').value.trim()
  get('order-location').textContent = get('location').value
  const purchases = get('purchases')
  purchases.replaceChildren()
    const currency = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  })
  const groups = new Map()
  let subtotalCents = 0
  let pricedLines = 0
  let missingLines = 0

  function addSummary(label, value) {
    const row = purchases.insertRow()
    const heading = row.insertCell()
    heading.colSpan = 4
    heading.textContent = label
    row.insertCell().textContent = value
    row.insertCell().colSpan = 2
  }

  purchaseList(rows).forEach(({ material, count }, index) => {
    const row = purchases.insertRow()
    row.insertCell().textContent = index + 1
    row.insertCell().textContent = material.name
    row.insertCell().textContent = amount(material, count)

    const unitPrice = row.insertCell()
    const lineTotal = row.insertCell()
    const groupName = material.group ?? material.name

    if (!groups.has(groupName)) {
      groups.set(groupName, { cents: 0, priced: 0, missing: 0 })
    }

    const group = groups.get(groupName)
    const cents = material.unitPriceCents

    if (Number.isSafeInteger(cents) && cents >= 0) {
      const lineCents = cents * count
      unitPrice.textContent = currency.format(cents / 100)
      lineTotal.textContent = currency.format(lineCents / 100)
      group.cents += lineCents
      group.priced++
      subtotalCents += lineCents
      pricedLines++
    } else {
      unitPrice.textContent = 'Price needed'
      lineTotal.textContent = '—'
      group.missing++
      missingLines++
    }

    const suppliers = material.suppliers ?? []
    addLines(row.insertCell(), suppliers.length ? suppliers.map(supplier => supplier.name) : ['—'])
    const links = row.insertCell()

    for (const supplier of suppliers) {
      if (!supplier.url) continue
      const line = document.createElement('div')
      const link = document.createElement('a')
      link.href = supplier.url
      link.target = '_blank'
      link.rel = 'noopener'
      link.textContent = supplier.label ?? supplier.name
      line.append(link)
      links.append(line)
    }
  })

  for (const [name, group] of groups) {
    if (group.priced > 0) {
      const label = group.missing > 0 ? ' priced subtotal' : ' subtotal'
      addSummary(name + label, currency.format(group.cents / 100))
    }
  }

  if (pricedLines > 0) {
    const label = missingLines > 0 ? 'Priced subtotal' : 'Materials total'
    addSummary(label, currency.format(subtotalCents / 100))
  }

  if (missingLines > 0) {
    addSummary('Purchase lines needing a price', String(missingLines))
  }
  get('calculator').hidden = true
  get('order').hidden = false
  get('order-title').focus()
  window.scrollTo(0, 0)
})

get('back').addEventListener('click', () => {
  get('order').hidden = true
  get('calculator').hidden = false
  get('submit-button').focus()
})
get('print').addEventListener('click', () => window.print())
