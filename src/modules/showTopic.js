import { DB } from '../main.js';

export function showTopic(topicId, phaseId) {
  const phase = DB.phases.find(p => p.id === phaseId);
  const topic = phase.topics.find(t => t.id === topicId);

  const view = document.getElementById('content-view');
  document.getElementById('welcome').style.display = 'none';

  view.innerHTML = `
    <h1>${topic.name}</h1>
    <p>${topic.desc}</p>

    <div class="video-wrapper">
      <iframe src="${topic.mainVideo.url}"></iframe>
    </div>

    <h3>Highlights</h3>
    ${topic.highlights.map(h => `
      <highlight-card 
        data-time="${h.time}"
        data-title="${h.title}">
      </highlight-card>
    `).join('')}
  `;
}