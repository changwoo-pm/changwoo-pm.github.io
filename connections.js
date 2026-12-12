(() => {
  const copy = document.querySelector('[data-copy-email]');
  if (copy) {
    copy.hidden = false;
    const status = document.querySelector('.copy-status');
    let reset;
    copy.addEventListener('click', async () => {
      clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(copy.dataset.copyEmail);
        copy.textContent = 'Copied ✓';
        copy.classList.add('is-copied');
        status.textContent = 'Email address copied.';
        reset = setTimeout(() => {
          copy.textContent = 'Copy';
          copy.classList.remove('is-copied');
          status.textContent = '';
        }, 2500);
      } catch {
        const email = document.getElementById('contact-email');
        const range = document.createRange();
        range.selectNodeContents(email);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = 'Email selected. Use your device’s Copy command.';
      }
    });
  }
  const filters = document.querySelector('.media-filter');
  if (filters) {
    filters.hidden = false;
    const groups = [...document.querySelectorAll('[data-media-category]')];
    const count = document.querySelector('.media-count');
    filters.addEventListener('click', event => {
      const button = event.target.closest('button[data-media-filter]');
      if (!button) return;
      const category = button.dataset.mediaFilter;
      filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      let visible = 0;
      groups.forEach(group => {
        group.hidden = category !== 'all' && category !== group.dataset.mediaCategory;
        if (!group.hidden) visible += group.querySelectorAll('.media-list li').length;
      });
      count.textContent = `${visible} articles${category === 'all' ? '' : ' · ' + button.textContent}`;
    });
  }
})();
