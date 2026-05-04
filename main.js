import './modules/SkillPhase.js';
import './modules/TopicNode.js';
import './modules/HighLightCard.js';
import './modules/ChapterBlock.js';

import { renderTree } from './modules/renderTree.js';

export let DB = {};

async function loadData() {
  const res = await fetch('./data/dragonball.json');
  DB = await res.json();
}

document.addEventListener('DOMContentLoaded', async () => {
  await loadData();
  renderTree();
});