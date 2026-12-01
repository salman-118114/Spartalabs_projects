/* <sd-quick-add data-variant-id="123"><button>Quick add</button></sd-quick-add> adds one unit and opens the cart drawer. */
class SdQuickAdd extends HTMLElement {
  connectedCallback() {
    this.button = this.querySelector('button')
    this.button?.addEventListener('click', () => this.add())
  }

  async add() {
    const id = String(this.dataset.variantId || '').trim()
    if (!id || !window.Shopify?.actions?.updateCart) return
    const label = this.button.textContent
    this.button.disabled = true
    this.button.textContent = this.dataset.addingLabel || label
    try {
      await window.Shopify.actions.updateCart(
        { lines: [{ merchandiseId: id, quantity: 1 }] },
        { event: { context: 'product', detail: { source: 'sd-quick-add' } } }
      )
      await window.Shopify.actions.openCart?.()
    } catch (error) {
      console.error(error)
    } finally {
      this.button.disabled = false
      this.button.textContent = label
    }
  }
}

if (!customElements.get('sd-quick-add')) customElements.define('sd-quick-add', SdQuickAdd)
