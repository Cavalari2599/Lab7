import { DB } from '../main.js';

class SkillPhase extends HTMLElement {
  connectedCallback() {
    const id = this.dataset.id;
    const phase = DB.phases.find(p => p.id === id);

    this.innerHTML = `
      <div>
        <span style="color:${phase.color}">${phase.label}</span>
        <h4>${phase.name}</h4>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${phase.topics.map(t => `
          <topic-node 
            data-topic="${t.id}" 
            data-phase="${id}">
          </topic-node>
        `).join('')}
      </div>
    `;
  }
}

customElements.define('skill-phase', SkillPhase);