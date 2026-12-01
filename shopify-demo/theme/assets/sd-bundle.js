/* <sd-bundle> lets shoppers tick the products in a ritual, shows the live total and adds them all to the cart in one request. */
class SdBundle extends HTMLElement {
  connectedCallback() {
    this.format = this.dataset.moneyFormat || '${{amount}}'
    this.boxes = [...this.querySelectorAll('input[type="checkbox"][data-variant-id]')]
    this.totalEl = this.querySelector('[data-sd-total]')
    this.button = this.querySelector('[data-sd-add]')
    this.statusEl = this.querySelector('[data-sd-status]')
    this.boxes.forEach((box) => box.addEventListener('change', () => this.update()))
    this.button?.addEventListener('click', () => this.add())
    this.update()
  }

  selected() {
    return this.boxes.filter((box) => box.checked)
  }

  money(cents) {
    const amount = (cents / 100).toFixed(2)
    return this.format.replace(/\{\{\s*\w+\s*\}\}/, amount)
  }

  update() {
    const items = this.selected()
    const total = items.reduce((sum, box) => sum + Number(box.dataset.price || 0), 0)
    if (this.totalEl) this.totalEl.textContent = this.money(total)
    if (this.button) this.button.disabled = items.length === 0
  }

  async add() {
    const items = this.selected()
    if (!items.length || !window.Shopify?.actions?.updateCart) return
    this.button.disabled = true
    if (this.statusEl) this.statusEl.textContent = ''
    try {
      await window.Shopify.actions.updateCart(
        { lines: items.map((box) => ({ merchandiseId: String(box.dataset.variantId), quantity: 1 })) },
        { event: { context: 'product', detail: { source: 'sd-bundle' } } }
      )
      await window.Shopify.actions.openCart?.()
    } catch (error) {
      if (this.statusEl) this.statusEl.textContent = this.dataset.errorMessage || ''
    } finally {
      this.button.disabled = false
    }
  }
}

if (!customElements.get('sd-bundle')) customElements.define('sd-bundle', SdBundle)
