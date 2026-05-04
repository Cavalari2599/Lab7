import { DB } from '../main.js';

export function renderTree() {
  document.getElementById('skill-tree-container').innerHTML =
    DB.phases.map(p =>
      `<skill-phase data-id="${p.id}"></skill-phase>`
    ).join('');
}