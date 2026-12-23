export const tagName = `stream-target`

class StreamTarget extends HTMLElement { }

if (!window.customElements.get(tagName)) {
  window.customElements.define(tagName, StreamTarget);
}
