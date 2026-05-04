class HighlightCard extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="highlight">
        ⏱ ${this.dataset.time} - ${this.dataset.title}
      </div>
    `;
  }
}

customElements.define('highlight-card', HighlightCard);