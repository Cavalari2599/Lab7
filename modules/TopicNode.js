import { showTopic } from '../modules/showTopic.js';

class TopicNode extends HTMLElement {
  connectedCallback() {
    const topic = this.dataset.topic;
    const phase = this.dataset.phase;

    this.innerHTML = `
      <button class="topic-cube">
        <span>${topic}</span>
      </button>
    `;

    this.querySelector('button').onclick = () => {
      showTopic(topic, phase);
    };
  }
}

customElements.define('topic-node', TopicNode);