class ChapterBlock extends HTMLElement {
  connectedCallback() {
    const data = JSON.parse(this.dataset.chapter);

    this.innerHTML = `
      <div class="highlight">
        <h4>${data.title}</h4>
        <iframe src="${data.video}"></iframe>
      </div>
    `;
  }
}

customElements.define('chapter-block', ChapterBlock);