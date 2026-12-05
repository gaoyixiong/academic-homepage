import { i18n } from '@params';

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('pre > code').forEach(code => {
    if (code.closest('.lntable td:not(:last-child)')) return;

    let wrapper = code.closest('.highlight');
    if (!wrapper) {
      wrapper = document.createElement('div');
      wrapper.className = 'highlight';
      code.parentElement.before(wrapper);
      wrapper.append(code.parentElement);
    }

    const button = document.createElement('button');
    button.className = 'copy-button';
    button.type = 'button';
    button.textContent = i18n.copy;
    button.setAttribute('aria-live', 'polite');
    button.addEventListener('click', async () => {
      const source = code.cloneNode(true);
      source.querySelectorAll('.ln, .lnt').forEach(number => number.remove());
      try {
        await navigator.clipboard.writeText(source.textContent);
        button.textContent = i18n.copied;
        setTimeout(() => { button.textContent = i18n.copy; }, 2000);
      } catch {
        window.getSelection()?.selectAllChildren(code);
      }
    });
    wrapper.append(button);
  });
});
